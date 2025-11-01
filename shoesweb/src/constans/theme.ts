import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Button' {
    interface ButtonPropsVariantOverrides {
        white: true;
        black: true;
        yellow: true;
        shopNow: true;
        viewAll: true;
    }
}
export const theme = createTheme({
    palette: {
        primary: {
            main: '#00e676',
            contrastText: '#fff',
        },
        secondary: {
            main: '#c1f377',
            contrastText: '#000',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '4px',
                    textTransform: 'none',
                },
            },
            variants: [
                {
                    props: { variant: 'contained' },
                    style: {
                        backgroundColor: '#00e676',
                        color: '#fff',
                        '&:hover': {
                            backgroundColor: '#00c853',
                        },
                    },
                },
                {
                    props: { variant: 'white' },
                    style: {
                        backgroundColor: '#ffffff',
                        color: '#000000',
                        border: '1px solid #e0e0e0',
                        '&:hover': {
                            backgroundColor: '#f5f5f5',
                        },
                    },
                },
                {
                    props: { variant: 'black' },
                    style: {
                        backgroundColor: '#000000',
                        color: '#ffffff',
                        '&:hover': {
                            backgroundColor: '#212121',
                        },
                    },
                },
                {
                    props: { variant: 'yellow' },
                    style: {
                        backgroundColor: '#c1f377',
                        color: '#000000',
                        '&:hover': {
                            backgroundColor: '#aee063',
                        },
                    },
                },
                {
                    props: { variant: 'shopNow' },
                    style: {
                        backgroundColor: 'transparent',
                        color: '#000000',
                        border: '1px solid #000000',
                        borderRadius: '9999px',
                        fontSize: '18px',
                        fontWeight: 500,
                        paddingLeft: '80px', 
                        paddingRight: '80px',
                        paddingTop: '16px', 
                        paddingBottom: '16px',
                        '&:hover': {
                            backgroundColor: '#C1F377',
                            borderColor: '#C1F377',
                        },
                    },
                },
                {
                    props: { variant: 'viewAll' },
                    style: {
                        backgroundColor: 'transparent',
                        color: '#000000',
                        border: '1px solid #000000',
                        borderRadius: '9999px',
                        fontSize: '18px',
                        fontWeight: 500,
                        paddingLeft: '96px', 
                        paddingRight: '96px',
                        paddingTop: '16px', 
                        paddingBottom: '16px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            backgroundColor: '#bef264',
                            borderColor: '#bef264',
                        },
                    },
                },
            ],
        },
    },
});