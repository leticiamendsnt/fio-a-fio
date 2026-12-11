import React, { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useRole } from "../../context/RoleContext";
import { useChat } from "../../context/ApiChatContext";
import { getUsers } from "../../services/api";
import { useApiData } from "../../hooks/useApiData";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import {
  MessageCircle,
  Send,
  Search,
  User,
  ArrowLeft,
  CheckCheck,
  Check,
  Plus,
  X,
} from "lucide-react";

export const ChatPage = () => {
  const { currentUser } = useRole();
  const {
    conversations,
    conversationsLoaded,
    activeConversationId,
    setActiveConversationId,
    sendMessage,
    markAsRead,
    getOrCreateConversationWithUser,
    isWsConnected,
  } = useChat();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: users = [] } = useApiData("users", getUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showNewChat, setShowNewChat] = useState(false);
  const [startingUserId, setStartingUserId] = useState(null);
  const [chatError, setChatError] = useState("");
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);
  const searchInputRef = useRef(null);

  // Disable body scroll when ChatPage is active to prevent outer page scrollbar
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Helper seguro para identificar o outro participante na conversa
  const getOtherParticipant = (conv) => {
    if (!conv) {
      return {
        id: "usr-fallback",
        name: "Usuária Fio a Fio",
        username: "crocheteira",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        role: "user",
      };
    }
    // Procura nos participantes povoados
    if (Array.isArray(conv.participants) && conv.participants.length > 0) {
      const other = conv.participants.find(
        (p) =>
          p &&
          p.id !== currentUser?.id &&
          p.username !== currentUser?.username,
      );
      if (other) return other;
    }
    // Procura em participantIds cruzando com users
    if (Array.isArray(conv.participantIds) && conv.participantIds.length > 0) {
      const otherId = conv.participantIds.find((id) => id !== currentUser?.id);
      if (otherId) {
        const found = users.find((u) => u.id === otherId);
        if (found) return found;
      }
    }
    return (
      conv.participants?.[0] || {
        id: "usr-fallback",
        name: "Usuária Fio a Fio",
        username: "crocheteira",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        role: "user",
      }
    );
  };

  // 1. ISOLA apenas as conversas do usuário logado
  // 2. UNE conversas com mensagens da mesma pessoa
  const unifiedConversations = React.useMemo(() => {
    if (!currentUser?.id) return [];

    const myConvs = conversations.filter((conv) => {
      const pIds = conv.participantIds || conv.participants?.map((p) => p?.id) || [];
      return pIds.includes(currentUser.id);
    });

    const map = new Map();
    for (const conv of myConvs) {
      const other = getOtherParticipant(conv);
      const otherKey = other?.id || other?.username || conv.id;

      if (!map.has(otherKey)) {
        map.set(otherKey, {
          ...conv,
          otherUser: other,
          allConvIds: [conv.id],
          messages: [...(conv.messages || [])],
        });
      } else {
        const existing = map.get(otherKey);
        existing.allConvIds.push(conv.id);
        const combined = [...existing.messages, ...(conv.messages || [])];
        const seen = new Set();
        const unique = [];
        for (const m of combined) {
          if (m?.id && !seen.has(m.id)) {
            seen.add(m.id);
            unique.push(m);
          }
        }
        existing.messages = unique;
        existing.unreadCount = (existing.unreadCount || 0) + (conv.unreadCount || 0);
        existing.lastMessage = unique.at(-1) || existing.lastMessage || conv.lastMessage;
      }
    }

    return Array.from(map.values());
  }, [conversations, currentUser?.id, users]);

  // Check query param (e.g., /chat?conv=conv-1, /chat?userId=usr-2 or /chat?user=mariabordadeira)
  useEffect(() => {
    if (!conversationsLoaded || !currentUser?.id) return;
    const convParam = searchParams.get("conv");
    const targetUserId = searchParams.get("userId") || searchParams.get("user");

    if (convParam) {
      setActiveConversationId(convParam);
      setSearchParams({}, { replace: true });
    } else if (targetUserId) {
      const foundUser = users.find(
        (u) =>
          (u.id === targetUserId || u.username === targetUserId) &&
          u.id !== currentUser.id,
      );
      if (foundUser) {
        getOrCreateConversationWithUser(currentUser.id, foundUser).then((id) => {
          if (id) setActiveConversationId(id);
          setSearchParams({}, { replace: true });
        });
      }
    } else if (!activeConversationId && unifiedConversations.length > 0) {
      setActiveConversationId(unifiedConversations[0].id);
    }
  }, [searchParams, setSearchParams, unifiedConversations, conversationsLoaded, users, currentUser?.id]);

  const activeConversation =
    unifiedConversations.find(
      (conv) =>
        conv.id === activeConversationId ||
        conv.allConvIds?.includes(activeConversationId),
    ) || (unifiedConversations.length > 0 ? unifiedConversations[0] : null);

  const activeOtherUser = activeConversation
    ? activeConversation.otherUser || getOtherParticipant(activeConversation)
    : null;

  // Mark conversation as read on select
  useEffect(() => {
    if (activeConversationId) {
      markAsRead(activeConversationId);
    }
  }, [activeConversationId]);

  // Auto scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConversation) return;
    sendMessage(activeConversation.id, inputText);
    setInputText("");
  };

  const handleStartConversation = async (targetUser) => {
    if (!currentUser?.id || !targetUser?.id || startingUserId) return;
    setChatError("");
    setStartingUserId(targetUser.id);
    try {
      const convId = await getOrCreateConversationWithUser(
        currentUser.id,
        targetUser,
      );
      if (convId) {
        setActiveConversationId(convId);
        setSearchTerm("");
        setShowNewChat(false);
      }
    } catch (err) {
      setChatError(
        err?.message || "Não foi possível iniciar a conversa. Tente novamente.",
      );
    } finally {
      setStartingUserId(null);
    }
  };

  const normalizedSearch = searchTerm.trim().replace(/^@/, "").toLowerCase();

  const existingOtherIds = React.useMemo(() => {
    const ids = new Set();
    for (const conv of unifiedConversations) {
      const otherId = conv.otherUser?.id;
      if (otherId) ids.add(otherId);
    }
    return ids;
  }, [unifiedConversations]);

  const filteredConversations = unifiedConversations.filter((conv) => {
    const other = conv.otherUser || getOtherParticipant(conv);
    if (!normalizedSearch) return true;
    const nameMatch = other?.name
      ? other.name.toLowerCase().includes(normalizedSearch)
      : false;
    const usernameMatch = other?.username
      ? other.username.toLowerCase().includes(normalizedSearch)
      : false;
    return nameMatch || usernameMatch;
  });

  const matchingNewUsers = React.useMemo(() => {
    if (!currentUser?.id) return [];
    if (!showNewChat && !normalizedSearch) return [];
    return users.filter((u) => {
      if (!u?.id || u.id === currentUser.id || existingOtherIds.has(u.id)) {
        return false;
      }
      if (!normalizedSearch) return true;
      const nameMatch = u.name?.toLowerCase().includes(normalizedSearch);
      const usernameMatch = u.username?.toLowerCase().includes(normalizedSearch);
      return Boolean(nameMatch || usernameMatch);
    });
  }, [users, currentUser?.id, existingOtherIds, normalizedSearch, showNewChat]);

  return (
    <div className="fixed inset-x-0 top-14 sm:top-16 bottom-[calc(4rem+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] z-30 flex items-center justify-center p-2 sm:p-6 bg-[#F8E9ED]">
      <Card className="w-full max-w-5xl h-full min-h-0 flex overflow-hidden border border-[#E8CCD4] shadow-2xl rounded-2xl sm:rounded-3xl bg-white">
        {/* Left Column: Conversations List with Internal Scrollbar */}
        <div
          className={`w-full md:w-80 lg:w-96 flex flex-col border-r border-[#E8CCD4] bg-[#F6DDE5]/40 shrink-0 ${
            activeConversationId ? "hidden md:flex" : "flex"
          }`}
        >
          {/* List Header */}
          <div className="p-4 border-b border-[#E8CCD4] bg-white/95 backdrop-blur-md shrink-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#F6DDE5] text-[#B94F70] flex items-center justify-center font-bold">
                  💬
                </div>
                <h1 className="font-extrabold text-lg text-[#251D20]">
                  Mensagens
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !showNewChat;
                  setShowNewChat(next);
                  if (next) {
                    setTimeout(() => searchInputRef.current?.focus(), 0);
                  }
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                  showNewChat
                    ? "bg-[#B94F70] text-white shadow-xs"
                    : "bg-[#F6DDE5] text-[#B94F70] hover:bg-[#E8CCD4]"
                }`}
                title={showNewChat ? "Fechar lista de pessoas" : "Iniciar nova conversa"}
              >
                {showNewChat ? <X size={13} /> : <Plus size={13} />}
                <span>{showNewChat ? "Fechar" : "Nova"}</span>
              </button>
            </div>

            {/* Search Box */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B94F70]"
              />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Buscar conversa ou pessoa (@usuario)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-white text-xs rounded-full border border-[#E8CCD4] text-[#251D20] placeholder-[#715B62] focus:outline-none focus:ring-2 focus:ring-[#B94F70]/50 shadow-2xs transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#715B62] hover:text-[#B94F70]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {chatError && (
              <p role="alert" className="mt-2 text-[11px] font-semibold text-red-600">
                {chatError}
              </p>
            )}
          </div>

          {/* Conversations & People Items: Dedicated Internal Scrollbar on Left */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 space-y-1.5">
            {matchingNewUsers.length > 0 && (
              <div className="pb-2 mb-2 border-b border-[#E8CCD4] space-y-1">
                <p className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#B94F70]">
                  Iniciar nova conversa ({matchingNewUsers.length})
                </p>
                {matchingNewUsers.map((person) => (
                  <button
                    key={person.id}
                    type="button"
                    disabled={startingUserId === person.id}
                    onClick={() => handleStartConversation(person)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-white/80 hover:bg-[#F6DDE5] text-[#251D20] transition-all text-left disabled:opacity-60"
                  >
                    <Avatar
                      src={person.avatar}
                      alt={person.name || "Usuária"}
                      size="md"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold truncate">
                          {person.name}
                        </span>
                        <span className="shrink-0 text-[10px] font-bold text-[#B94F70] bg-[#F6DDE5] px-2 py-0.5 rounded-full">
                          {startingUserId === person.id ? "Abrindo..." : "Conversar"}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#715B62] truncate">
                        @{person.username}
                        {person.role === "creator" ? " • Professora" : ""}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {filteredConversations.length === 0 && matchingNewUsers.length === 0 ? (
              <div className="p-8 text-center text-[#715B62] space-y-2">
                <MessageCircle size={32} className="mx-auto text-[#D98CA1]" />
                <p className="text-xs font-semibold">
                  {showNewChat
                    ? "Você já tem conversas com todas as pessoas encontradas"
                    : "Nenhuma conversa ou pessoa encontrada"}
                </p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const other = conv.otherUser || getOtherParticipant(conv);
                const isSelected = activeConversation?.id === conv.id || conv.allConvIds?.includes(activeConversationId);
                const unread = (conv.unreadCount > 0) || (conv.lastMessage && conv.lastMessage.read === false && conv.lastMessage.senderId !== currentUser?.id);

                return (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 text-left ${
                      isSelected
                        ? "bg-[#B94F70] text-white shadow-md shadow-[#B94F70]/20 scale-[1.01]"
                        : "hover:bg-[#F6DDE5] bg-white/60 text-[#251D20]"
                    }`}
                  >
                    <div className="relative shrink-0">
                      <Avatar
                        src={other?.avatar}
                        alt={other?.name || "Usuária"}
                        size="md"
                      />
                      {/* A bolinha verde só aparece quando há mensagem não lida e a conversa não está selecionada */}
                      {unread && !isSelected && (
                        <span
                          className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white animate-pulse"
                          title="Mensagem não lida"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-extrabold truncate ${isSelected ? "text-white" : "text-[#251D20]"}`}
                        >
                          {other?.name || "Usuária"}
                        </span>
                        {conv.lastMessage && (
                          <span
                            className={`text-[10px] font-medium ${isSelected ? "text-[#F6DDE5]" : "text-[#715B62]"}`}
                          >
                            {conv.lastMessage.timestamp}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-0.5">
                        <p
                          className={`text-[11px] truncate ${
                            isSelected
                              ? "text-[#F6DDE5] font-medium"
                              : unread
                                ? "font-bold text-[#251D20]"
                                : "text-[#715B62]"
                          }`}
                        >
                          {conv.lastMessage?.text || "Sem mensagens"}
                        </p>
                        {unread && !isSelected && (
                          <span className="ml-1.5 shrink-0 bg-[#B94F70] text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Chat Thread */}
        <div
          className={`flex-1 flex flex-col bg-[#F8E9ED]/30 ${
            !activeConversationId ? "hidden md:flex" : "flex"
          }`}
        >
          {activeConversation && activeOtherUser ? (
            <>
              {/* Thread Header */}
              <div className="p-3.5 px-3 sm:px-6 border-b border-[#E8CCD4] bg-white/95 backdrop-blur-md flex items-center justify-between gap-2 shadow-2xs shrink-0">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <button
                    onClick={() => setActiveConversationId(null)}
                    className="md:hidden p-1.5 text-[#251D20] hover:text-[#B94F70] rounded-full hover:bg-[#F6DDE5] shrink-0"
                    aria-label="Voltar para conversas"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <Avatar
                    src={activeOtherUser?.avatar}
                    alt={activeOtherUser?.name || "Conversa"}
                    size="md"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h2 className="font-extrabold text-sm text-[#251D20] truncate">
                        {activeOtherUser?.name || "Conversa"}
                      </h2>
                      {activeOtherUser?.role === "creator" && (
                        <span className="shrink-0 bg-[#F6DDE5] text-[#B94F70] text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-[#D98CA1]/50">
                          Professora 🧶
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-0.5">
                      <p className="text-[11px] text-[#715B62]">
                        @{activeOtherUser?.username || "crocheteira"} • On-line
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                          isWsConnected
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-zinc-100 text-zinc-600 border border-zinc-200"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${isWsConnected ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"}`}
                        />
                        {isWsConnected ? "WebSocket Ativo" : "Sincronizado"}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    navigate(`/perfil?user=${activeOtherUser?.username || ""}`)
                  }
                  className="rounded-full text-xs font-bold border-[#E8CCD4] text-[#251D20] hover:bg-[#F6DDE5] hover:text-[#B94F70]"
                >
                  <User size={14} />
                  <span className="hidden sm:inline">Ver Perfil</span>
                </Button>
              </div>

              {/* Messages Container */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-3 bg-[#FFF9FB]">
                <div className="text-center my-2">
                  <span className="bg-[#F6DDE5] text-[#B94F70] text-[10px] font-bold px-3.5 py-1 rounded-full border border-[#D98CA1]/60 shadow-2xs">
                    Conversa segura e privada no Fio a Fio 🧶
                  </span>
                </div>

                {activeConversation.messages.length === 0 ? (
                  <div className="py-10 text-center text-xs text-[#715B62]">
                    Envie a primeira mensagem abaixo para iniciar a conversa com{" "}
                    <span className="font-bold text-[#251D20]">
                      {activeOtherUser?.name || "esta pessoa"}
                    </span>
                    .
                  </div>
                ) : (
                  activeConversation.messages.map((msg) => {
                    const isMe = msg.senderId === currentUser.id;

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? "items-end" : "items-start"} max-w-[85%] sm:max-w-[70%] ${
                          isMe ? "ml-auto" : "mr-auto"
                        }`}
                      >
                        <div
                          className={`p-3.5 px-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                            isMe
                              ? "bg-[#B94F70] text-white rounded-2xl rounded-br-xs font-medium shadow-sm"
                              : "bg-white text-[#251D20] border border-[#E8CCD4] rounded-2xl rounded-bl-xs font-normal"
                          }`}
                        >
                          {msg.text}
                        </div>

                        <div className="flex items-center gap-1 mt-1 text-[10px] text-[#715B62] px-1">
                          <span>{msg.timestamp}</span>
                          {isMe && (
                            <CheckCheck size={12} className="text-[#B94F70]" />
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSend}
                className="p-3 sm:p-4 bg-white border-t border-[#E8CCD4] flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  placeholder="Escreva sua mensagem com carinho..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-[#F6DDE5]/50 border border-[#E8CCD4] rounded-full text-xs sm:text-sm text-[#251D20] placeholder-[#715B62] focus:outline-none focus:ring-2 focus:ring-[#B94F70]/60 focus:bg-white transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="w-10 h-10 rounded-full bg-[#B94F70] hover:bg-[#963B58] text-white flex items-center justify-center shadow-md shadow-[#B94F70]/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95 shrink-0"
                  aria-label="Enviar mensagem"
                >
                  <Send size={18} className="translate-x-0.5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#FFF9FB] space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F6DDE5] text-[#B94F70] flex items-center justify-center text-2xl shadow-inner">
                💬
              </div>
              <div className="max-w-xs space-y-1">
                <h3 className="font-extrabold text-base text-[#251D20]">
                  Suas Conversas no Fio a Fio
                </h3>
                <p className="text-xs text-[#715B62]">
                  Selecione uma conversa ou clique em &ldquo;Nova&rdquo; ao lado para buscar alguém e começar a conversar.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowNewChat(true);
                  setTimeout(() => searchInputRef.current?.focus(), 0);
                }}
                className="rounded-full text-xs font-bold"
              >
                <Plus size={14} />
                <span>Iniciar nova conversa</span>
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
