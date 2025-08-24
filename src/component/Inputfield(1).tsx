import { alpha, styled } from '@mui/material/styles';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import { type OutlinedInputProps } from '@mui/material/OutlinedInput';

const InputField = styled((props: TextFieldProps) => (
    <TextField
        // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
        InputProps={{ disableunderline: "true" } as Partial<OutlinedInputProps>}
        {...props}
    />
))(({ theme }) => ({
    '& label.Mui-focused': {
        color: '#00bfe6',
    },
    '& label': {
        color: '#ffffff',
    },
    '& .MuiOutlinedInput-root': {
        borderRadius: 8,
        overflow: 'hidden',
        '& fieldset': {
          borderColor: '#00bfe6',
        },

        '&:hover fieldset': {
            borderColor: '#FFFFFF',
        },
    },
    '& .MuiFilledInput-root': {
        backgroundColor: theme.palette.mode === 'light' ? '#E0E3E7' : '#2D3843',
        border: '1px solid #fff',
        borderColor: theme.palette.mode === 'light' ? '#E0E3E7' : '#2D3843',
        transition: theme.transitions.create([
            'border-color',
            'background-color',
            'box-shadow',
            'color'
        ]),
        '&.Mui-focused': {
            backgroundColor: '#E0E3E7',
            boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
            borderColor: theme.palette.primary.main,
            color: '#ffffff'
        }
    }
}));

export default InputField
