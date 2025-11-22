const QUESTIONS = [
    ["Quelle est la capitale de la France ?", "Paris"],
    ["Combien font 5 + 7 ?", "12"],
    ["Quel est le langage utilisé pour styliser une page web ?", "CSS"],
    ["Quelle balise HTML sert à insérer une image ?", "<img>"],
    ["JavaScript s'exécute principalement dans le navigateur : vrai ou faux ?", "vrai"]
];

function lancerQuiz() {
    let score = 0;
    for (let i = 0; i < QUESTIONS.length; i++) {
        let question = QUESTIONS[i][0];
        let reponseCorrecte = QUESTIONS[i][1]
        let reponseUtilisateur = prompt(question);
    if (reponseUtilisateur.toLowerCase() === reponseCorrecte.toLowerCase()) {
            console.log("Réponse juste !");
            score++;
        } else {
            console.log("Réponse fausse !");
        }
    }
    console.log("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
}
