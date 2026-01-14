import { Container } from './styled';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';

export type CommentsProps = {
  slug: string;
  title?: string;
};

export const Comments = ({ slug, title }: CommentsProps) => {
  const commentsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const isScriptLoaded = useRef(false);
  useEffect(() => {

    if (typeof window === 'undefined') return;


    if (isScriptLoaded.current) return;

    console.log('🔄 Preparando Utterances para:', {
      slug,
      title,
      pathname: router.asPath,
      fullPath: window.location.href,
    });


    const timer = setTimeout(() => {
      if (!commentsRef.current) return;


      while (commentsRef.current.firstChild) {
        commentsRef.current.removeChild(commentsRef.current.firstChild);
      }


      const scriptContainer = document.createElement('div');
      scriptContainer.id = `utterances-container-${slug}`;
      scriptContainer.className = 'utterances-script-container';
      commentsRef.current.appendChild(scriptContainer);


      const script = document.createElement('script');
      script.src = 'https://utteranc.es/client.js';
      script.setAttribute('repo', 'MarcelobigBird/blog_next');


      script.setAttribute('issue-term', 'url');


      script.setAttribute('label', 'comentarios');
      script.setAttribute('theme', 'github-light');
      script.setAttribute('crossorigin', 'anonymous');
      script.async = true;
      script.defer = true;

      script.onload = () => {
        console.log('✅ Utterances carregado com sucesso!');
        isScriptLoaded.current = true;
      };

      script.onerror = (error) => {
        console.error('❌ Erro ao carregar Utterances:', error);
        isScriptLoaded.current = false;
      };


      scriptContainer.appendChild(script);

      console.log('📦 Script Utterances adicionado ao DOM');
    }, 100);


    return () => {
      clearTimeout(timer);
      isScriptLoaded.current = false;


      if (commentsRef.current) {
        while (commentsRef.current.firstChild) {
          commentsRef.current.removeChild(commentsRef.current.firstChild);
        }
      }
    };
  }, [slug, title, router.asPath]);

  return (
    <Container>
      <div
        ref={commentsRef}
        id={`comments-container-${slug}`}
        style={{ minHeight: '300px' }}
      />
    </Container>
  );
};
