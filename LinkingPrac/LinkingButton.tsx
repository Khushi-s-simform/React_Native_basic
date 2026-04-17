// components/LinkButton.tsx
import React from 'react';
import { Button } from 'react-native';
import { openSafeURL } from './linking'

type Props = {
  title: string;
  url: string;
};

export default function LinkButton({ title, url }: Props) {
  return (
    <Button
      title={title}
      onPress={() => openSafeURL(url)}
    />
  );
}