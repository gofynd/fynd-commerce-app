import { useContext } from 'react';
import { ThemeCustomContext } from '../context/theme';

export function useTheme() {
	console.log('ThemeCustomContext', ThemeCustomContext);
	return useContext(ThemeCustomContext);
}
