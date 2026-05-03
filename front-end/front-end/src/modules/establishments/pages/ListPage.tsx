import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getEstablishments } from '../establishment.slice';
import { Card } from '../components/Card';

export const ListPage = () => {
  const dispatch = useAppDispatch();
  const { list } = useAppSelector((s) => s.establishments);

  useEffect(() => {
    dispatch(getEstablishments());
  }, []);

  return (
    <div>
      {list.map((item: any) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
};