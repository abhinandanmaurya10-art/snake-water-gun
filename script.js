const score = { player: 0, computer: 0, rounds: 0 };
        const details = document.getElementById('details');
        const resultEl = document.getElementById('result');
        const playerScoreEl = document.getElementById('playerScore');
        const computerScoreEl = document.getElementById('computerScore');
        const roundCountEl = document.getElementById('roundCount');

        function play(userChoice) {
            const choices = ['Snake', 'Water', 'Gun'];
            const computerChoice = choices[Math.floor(Math.random() * choices.length)];
            const normalizedUser = userChoice.toLowerCase();
            const normalizedComputer = computerChoice.toLowerCase();

            let result = '';
            let resultClass = 'result-draw';

            if (normalizedUser === normalizedComputer) {
                result = '🤝 Draw! Nobody wins this round.';
                resultClass = 'result-draw';
            } else if (
                (normalizedUser === 'snake' && normalizedComputer === 'water') ||
                (normalizedUser === 'water' && normalizedComputer === 'gun') ||
                (normalizedUser === 'gun' && normalizedComputer === 'snake')
            ) {
                result = '🎉 You Win! Well played.';
                score.player += 1;
                resultClass = 'result-win';
            } else {
                result = '💻 Computer Wins! Try the next round.';
                score.computer += 1;
                resultClass = 'result-lose';
            }

            score.rounds += 1;
            playerScoreEl.textContent = score.player;
            computerScoreEl.textContent = score.computer;
            roundCountEl.textContent = score.rounds;

            details.innerHTML = `
                <strong>You chose:</strong> ${userChoice} <br>
                <strong>Computer chose:</strong> ${computerChoice}
            `;

            resultEl.textContent = result;
            resultEl.className = resultClass;
            details.classList.add('fade');
            resultEl.classList.add('fade');

            window.setTimeout(() => {
                details.classList.remove('fade');
                resultEl.classList.remove('fade');
            }, 360);
        }