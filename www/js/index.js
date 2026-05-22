/* Messages d'encouragement par catégorie IMC */
var messages = {
    under: [
        "Votre corps mérite plus d'énergie — enrichissez vos repas de protéines et de bonnes graisses.",
        "Chaque calorie compte : consultez un nutritionniste pour un plan alimentaire adapté à vous.",
        "Prenez soin de vous avec douceur : mangez régulièrement et variez vos aliments."
    ],
    normal: [
        "Excellent ! Votre IMC est dans la zone idéale — continuez sur cette lancée !",
        "Votre équilibre est admirable. Maintenez cette belle hygiène de vie au quotidien.",
        "Bravo ! Vous êtes sur la bonne voie. Un peu d'activité physique régulière et c'est parfait."
    ],
    over: [
        "Un petit effort peut faire une grande différence — 30 min de marche par jour, c'est un bon départ !",
        "Vous pouvez y arriver ! Réduisez les sucres rapides et misez sur les légumes et les fibres.",
        "Chaque pas compte. Fixez-vous un objectif progressif et célébrez chaque petite victoire !"
    ],
    obese: [
        "Votre santé est une priorité — parlez-en à votre médecin pour un accompagnement personnalisé.",
        "Le changement commence aujourd'hui : un repas équilibré, une promenade… la route est devant vous.",
        "Vous n'êtes pas seul(e). Des professionnels de santé peuvent vous guider avec bienveillance."
    ]
};

function getMessage(cat) {
    var list = messages[cat];
    return list[Math.floor(Math.random() * list.length)];
}

function calculateIMC() {
    var weight    = parseFloat(document.getElementById('weight').value);
    var heightCm  = parseFloat(document.getElementById('height').value);
    var resultBox = document.getElementById('resultBox');
    var valueEl   = document.getElementById('imcValue');
    var catEl     = document.getElementById('imcCategory');
    var msgEl     = document.getElementById('imcMessage');

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        resultBox.classList.remove('hidden');
        resultBox.className = 'result-box invalid';
        valueEl.textContent = '--';
        catEl.textContent   = 'Veuillez saisir un poids et une taille valides';
        msgEl.textContent   = '';
        return;
    }

    var heightM    = heightCm / 100;
    var imc        = weight / (heightM * heightM);
    var imcRounded = imc.toFixed(1);

    var category, cssClass;
    if (imc < 18.5) {
        category = 'Maigreur';
        cssClass  = 'under';
    } else if (imc < 25) {
        category = 'Corpulence normale';
        cssClass  = 'normal';
    } else if (imc < 30) {
        category = 'Surpoids';
        cssClass  = 'over';
    } else {
        category = 'Obésité';
        cssClass  = 'obese';
    }

    resultBox.className   = 'result-box ' + cssClass;
    valueEl.textContent   = imcRounded;
    catEl.textContent     = category;
    msgEl.textContent     = getMessage(cssClass);
}

function resetForm() {
    document.getElementById('weight').value = '';
    document.getElementById('height').value = '';
    var resultBox = document.getElementById('resultBox');
    resultBox.className = 'result-box hidden';
    document.getElementById('imcValue').textContent   = '--';
    document.getElementById('imcCategory').textContent = '--';
    document.getElementById('imcMessage').textContent  = '';
}

document.addEventListener('deviceready', function () {}, false);
