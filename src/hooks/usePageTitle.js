import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';

export const usePageTitle = (title) => {
  const { setNavTitle } = useOutletContext();
  
  useEffect(() => {
    setNavTitle(title);
  }, [title, setNavTitle]);
};
