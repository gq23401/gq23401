import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        primary: {
            light: '#4de1ffab',
            main: '#00bfe6',
            dark: '#006a80',
            contrastText: '#fff'
        }
    },
    components: {
        MuiFormHelperText: {
            styleOverrides: {
                root: {
                    color: "red"
                }
            }
        }
    }
});
