import { atom } from 'jotai';

export const countAtom = atom(0);
export const userAtom = atom({ name: '', email: '' });
export const itemsAtom = atom([]);
