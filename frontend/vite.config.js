import{defineconfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineconfig({
    plugins: [react()],
    server:{
        port:3000,
        open: true
    }
})