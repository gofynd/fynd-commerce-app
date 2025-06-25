import React from 'react';

export const ThemeCustomContext = React.createContext({
	bundle: {},
	addExtensionToBundle: () => {
		// This will be over-ridden in `ThemeProvider`
	},
});
