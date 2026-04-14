import { useEffect } from 'react';

interface MetaOptions {
  title: string;
  description: string;
}

export function useMeta({ title, description }: MetaOptions) {
  useEffect(() => {
    document.title = title;
    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;
  }, [title, description]);
}
