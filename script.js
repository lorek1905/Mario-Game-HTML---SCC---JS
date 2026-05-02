/* chamando os elementos    */
const mario = document.querySelector('.mario');
const cano = document.querySelector('.cano');
const score = document.querySelector('.score');
const gameOver = document.querySelector('.game-over');
let count = 0;


/*fazendo a animação de pulo */
const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 1000);
}

const loop = setInterval(() => { /*loop para verificar a colisão entre o cano e o mario,  método JavaScript usado para executar repetidamente uma função ou trecho de código em intervalos fixos de tempo (em milissegundos)*/

    const canoPosition = cano.offsetLeft; 
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
    
    if (canoPosition <= 80 && canoPosition > 0 && marioPosition < 190){
        cano.style.animation = 'none';  //para a animação do cano
        cano.style.left = `${canoPosition}px`;//o ${canoPosition}px é usado para definir a posição atual do cano, mantendo-o no lugar onde ocorreu a colisão

        mario.style.animation = 'none';  
        mario.style.bottom = `${marioPosition}px`;

        mario.src = "imgs/super-mario-world.gif";//troca a imagem do mario para a imagem de game over

        clearInterval(loop); //faz o loop parar de rodar, ou seja, para de verificar a colisão

         gameOver.style.display = 'block'; //exibe a mensagem de game over

    } else {
        count++;//incrementa a pontuação a cada loop, ou seja, a cada vez que o cano passa pelo mario sem colisão
        score.innerHTML = `Pontuação : ${count}`;     //atualiza a pontuação exibida na tela, mostrando o número de pontos acumulados até o momento
    }

}, 10);


function restartGame() {
            location.reload(); //recarrega a página para reiniciar o jogo
        } 


document.addEventListener('keydown', jump); /* chamando a animação de pulo  */