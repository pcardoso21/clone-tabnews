function Home() {
    return(
        <div>
            <h1>Anya, o que eu tenho a escrever</h1>
            <Titulo />
        </div>
    );
}

function Titulo() {
    return(
        <div>
            <p>Estou realizando meu primeiro desafio nos meus estudos,
                e deveria primeiramente te agradecer por sempre me apoiar,
                por me tornar uma pessoa melhor, por me ajudar a ser todo
                dia um eu diferente e melhorado, sou muito grato aos seus
                ensinamentos, a todas as sensações que você me proporciona,
                e sempre amarei você, és a pessoa mais importante pra mim,
                obrigado por existir Anya.
                <Imagem />
            </p>
        </div>
    );
}

function Imagem() {
    return (
        <img src="https://img.magnific.com/vetores-premium/ilustracao-em-vetor-de-sinal-de-icone-de-coracao-realista-3d-vermelho-isolado-no-fundo-branco_503038-547.jpg?semt=ais_test_b&w=740&q=80"/>
    );
}

export default Home;