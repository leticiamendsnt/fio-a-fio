import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardBody, CardFooter } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Heart, MessageCircle, Share2, Edit3, Trash2 } from 'lucide-react';
import { PostCommentsModal } from './PostCommentsModal';
import { EditPostModal } from './EditPostModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateRecord, deleteRecord, likePost } from '../../services/api';
import { useRole } from '../../context/RoleContext';

export const PostCard = ({ post }) => {
  const queryClient = useQueryClient();
  const { currentUser, currentRole } = useRole();
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [comments, setComments] = useState(post.comments || []);

  const isAuthor = Boolean(currentUser?.id && (currentUser.id === post.authorId || currentUser.id === post.author?.id));
  const canManage = isAuthor || currentRole === 'admin';

  const likeMutation = useMutation({
    mutationFn: async () => {
      return await likePost(post.id, currentUser?.id);
    },
    onSuccess: (updatedPost) => {
      if (updatedPost && typeof updatedPost.likesCount === 'number') {
        setLikesCount(updatedPost.likesCount);
        setIsLiked(Boolean(updatedPost.isLiked));
      }
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
    onError: () => {
      // Reverte estado otimista em caso de erro
      setIsLiked((prev) => !prev);
      setLikesCount((prev) => (isLiked ? prev + 1 : Math.max(0, prev - 1)));
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: async (id) => {
      return await deleteRecord('posts', id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
    onError: () => {
      alert('Não foi possível excluir a publicação. Verifique o servidor local.');
    },
  });

  const toggleLike = () => {
    // Atualização otimista imediata na interface
    const nextIsLiked = !isLiked;
    const nextLikesCount = nextIsLiked ? likesCount + 1 : Math.max(0, likesCount - 1);
    setIsLiked(nextIsLiked);
    setLikesCount(nextLikesCount);
    likeMutation.mutate();
  };

  const handleDelete = () => {
    if (!window.confirm('Tem certeza que deseja excluir esta publicação? Esta ação não pode ser desfeita.')) {
      return;
    }
    deletePostMutation.mutate(post.id);
  };

  const handleCommentAdded = (postId, updatedComments) => {
    setComments(updatedComments);
  };

  const currentPostWithComments = {
    ...post,
    comments: comments,
    commentsCount: comments.length,
    isLiked,
    likesCount,
  };

  const author = post.author || post.authorSnapshot || {};
  const authorProfileLink = `/perfil?user=${author.username || author.id || post.authorId || ''}`;

  return (
    <>
      <Card className="mb-6 border-[#E8CCD4] hover:border-[#D98CA1] transition-all duration-300 shadow-craft bg-white">
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6 sm:py-3.5 border-b border-[#E8CCD4]">
          <Link to={authorProfileLink} className="flex items-center gap-3 group hover:opacity-85 transition-opacity self-center">
            <Avatar src={author.avatar} alt={author.name} size="sm" className="border border-[#D98CA1] group-hover:scale-105 transition-transform" />
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5 leading-tight">
                <span className="font-extrabold text-sm text-[#251D20] group-hover:text-[#B94F70] transition-colors">
                  {author.name || 'Usuária Fio a Fio'}
                </span>
                {author.verified && (
                  <span className="text-[10px] bg-[#F6DDE5] text-[#B94F70] px-2 py-0.5 rounded-full font-extrabold border border-[#D98CA1]">
                    Professora 🧶
                  </span>
                )}
              </div>
              <p className="text-[11px] font-medium text-[#715B62] leading-tight mt-0.5">{post.timeAgo || 'Recentemente'} • @{author.username || 'fioafio'}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2 self-center">
            {post.category && (
              <span className="max-w-full break-words text-center text-[11px] font-extrabold px-3 py-1 bg-[#F6DDE5] text-[#B94F70] rounded-full border border-[#D98CA1] shadow-2xs">
                {post.category}
              </span>
            )}

            {canManage && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(true)}
                  className="p-1.5 text-zinc-400 hover:text-[#B94F70] hover:bg-[#F6DDE5]/60 rounded-lg transition-colors"
                  title="Editar publicação"
                  aria-label="Editar publicação"
                >
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deletePostMutation.isPending}
                  className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Excluir publicação"
                  aria-label="Excluir publicação"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )}
          </div>
        </CardHeader>

        <CardBody className="py-4 px-4 sm:px-6 space-y-3">
          <h3
            className="break-words font-extrabold text-base text-[#251D20] leading-snug cursor-pointer hover:text-[#B94F70] transition-colors"
            onClick={() => setIsCommentsOpen(true)}
          >
            {post.title}
          </h3>
          <p className="break-words text-sm text-[#251D20]/85 leading-relaxed">{post.content}</p>
          {post.image && (
            <div
              className="rounded-2xl overflow-hidden border border-[#E8CCD4] my-3 cursor-pointer group shadow-2xs bg-[#F8E9ED]/30 flex items-center justify-center max-h-[480px]"
              onClick={() => setIsCommentsOpen(true)}
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-auto max-h-[480px] object-cover object-center mx-auto group-hover:scale-[1.01] transition-transform duration-300"
              />
            </div>
          )}
        </CardBody>

        <CardFooter className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8CCD4]">
          <div className="flex min-w-0 flex-wrap items-center gap-1 sm:gap-2">
            <Button
              variant={isLiked ? 'secondary' : 'ghost'}
              size="sm"
              onClick={toggleLike}
              disabled={likeMutation.isPending}
              className={isLiked ? 'text-[#B94F70] bg-[#F6DDE5] border-[#D98CA1] font-extrabold shadow-2xs' : 'text-[#715B62] hover:text-[#B94F70] hover:bg-[#F6DDE5]/50'}
            >
              <Heart size={16} className={isLiked ? 'fill-[#B94F70] text-[#B94F70]' : ''} />
              <span>{likesCount} Curtidas</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCommentsOpen(true)}
              className="text-[#715B62] hover:text-[#B94F70] hover:bg-[#F6DDE5]/50"
            >
              <MessageCircle size={16} />
              <span>{comments.length} Comentários</span>
            </Button>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => alert('Link copiado para compartilhamento!')}
              className="text-[#715B62] hover:text-[#B94F70] hover:bg-[#F6DDE5]/50"
              aria-label="Compartilhar publicação"
            >
              <Share2 size={16} />
            </Button>
          </div>
        </CardFooter>
      </Card>

      <PostCommentsModal
        isOpen={isCommentsOpen}
        onClose={() => setIsCommentsOpen(false)}
        post={currentPostWithComments}
        onCommentAdded={handleCommentAdded}
      />

      <EditPostModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        post={post}
      />
    </>
  );
};
