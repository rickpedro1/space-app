import styled from "styled-components"
import CampoTexto from "../../../CampoTexto"

const HeaderEstilizado = styled.header`
    padding: 20px 40px; /* diminui o top/bottom e adiciona espaço nas laterais */
    display: flex;
    justify-content: space-between;
    align-items: center; /* alinha verticalmente logo e input */
    
    img {
        max-width: 180px; /* ajusta o tamanho da logo */
        height: auto;
    }
`

const Cabecalho = () => {
    return (
        <HeaderEstilizado>
            <img src="/imagens/logo.png" alt="logo" />
            <CampoTexto />
        </HeaderEstilizado>
    )
}

export default Cabecalho
