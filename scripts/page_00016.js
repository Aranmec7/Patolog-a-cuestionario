//=========================================
// File name: page_NNNNN.js
//-----------------------------------------
// Project : QuizFaber 4.1.9
// Licence : GNU General Public License v3.0
// Author  : Luca Galli
// Email   : info@quizfaber.com
//-----------------------------------------
// Script for NNNNN-th question
//=========================================

    var listLeft15;
    var listLeftHtml15;
    var listRight15;
    var orderLeft15;
    var orderRight15;



$(document).ready(function ()
{
	const questionIndex = 15;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft15 = new CreateListLeft15();
    listLeftHtml15 = new CreateListLeftHtml15();
    listRight15 = new CreateListRight15();
    orderLeft15 = new ShuffleMatchingOrder(listLeft15.length);
    orderRight15 = new ShuffleMatchingOrder(listRight15.length);
    var hideLeftDropdown = true;
    var textHtml = CreateMatchingLists(listLeft15, listLeftHtml15, listRight15, orderLeft15, orderRight15, "idDD15", textSelect, hideLeftDropdown);
    $('#matching15').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft15);
    var maxRightSize = GetMaxSizeRightColumn(listRight15);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft15, "idDD15", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft15, "idDD15", hideLeftDropdown);


});

$(window).on("beforeunload", function ()
{
	PageUnload();
	window.scrollTo(0, 0);
});

$(window).on("scroll", function ()
{
	PageOnScroll();
});


/* Code generated function */
function InitQuestion16()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 15;
    var weight = DecodeNumber('27YOlPSsi40=', 196, 0, 99999);
    var numOfAnswers = 16;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('27YOlPSsi40=', 196, -1000, 1000),DecodeDecimal('cX5eALm6qCc=', 196, -1000, 1000),DecodeDecimal('cX5eALm6qCc=', 196, -1000, 1000));
    question.num = 16;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione la hormona vitamina, prot o marcador tumoral con su causa de valor aumentado";
    question.noChoice = false;
    for (i = 0; i < orderLeft15.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD15", i);
        choice[1] = GetSelextedItemRight("idDD15", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft15.length; j++)
        {
            if (listLeft15[j] === choice[0])
            {
                valuation.push(listRight15[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion16()
{
    ClearMatching("idDD15", 0);
    ClearMatching("idDD15", 1);
    ClearMatching("idDD15", 2);
    ClearMatching("idDD15", 3);
    ClearMatching("idDD15", 4);
    ClearMatching("idDD15", 5);
    ClearMatching("idDD15", 6);
    ClearMatching("idDD15", 7);
    ClearMatching("idDD15", 8);
    ClearMatching("idDD15", 9);
    ClearMatching("idDD15", 10);
    ClearMatching("idDD15", 11);
    ClearMatching("idDD15", 12);
    ClearMatching("idDD15", 13);
    ClearMatching("idDD15", 14);
    ClearMatching("idDD15", 15);

}


/* Code generated function */
function CreateListLeft15()
{
    this.length = 16;
    this[0] = 'Match 1';
    this[1] = 'Match 2';
    this[2] = 'Match 3';
    this[3] = 'Match 4';
    this[4] = 'Match 5';
    this[5] = 'Match 6';
    this[6] = 'Match 7';
    this[7] = 'Match 8';
    this[8] = 'Match 9';
    this[9] = 'Match 10';
    this[10] = 'Match 11';
    this[11] = 'Match 12';
    this[12] = 'Match 13';
    this[13] = 'Match 14';
    this[14] = 'Match 15';
    this[15] = 'Match 16';

}

/* Code generated function */
function CreateListRight15()
{
    this.length = 16;
    this[0] = unescape(DecodeString("Vp+JSdrtEjF8RjQa"));
    this[1] = unescape(DecodeString("gzCgHXkbmGw="));
    this[2] = unescape(DecodeString("16vLhJWcF9U="));
    this[3] = unescape(DecodeString("U+gHqtYfry0="));
    this[4] = unescape(DecodeString("6tEfhF1ZiWI="));
    this[5] = unescape(DecodeString("NNL8hrDFJI+xWgG6"));
    this[6] = unescape(DecodeString("vuR7aHVYtdc="));
    this[7] = unescape(DecodeString("S/FOlp1X0Q4="));
    this[8] = unescape(DecodeString("HUVkl8HECec="));
    this[9] = unescape(DecodeString("6IIbwHS67HI="));
    this[10] = unescape(DecodeString("ug+0u6f36t0="));
    this[11] = unescape(DecodeString("NImS9F+tXoNBVqT8"));
    this[12] = unescape(DecodeString("jW5XvXpWUUo="));
    this[13] = unescape(DecodeString("d//rhW8QWW0="));
    this[14] = unescape(DecodeString("raRzqbJCqxA="));
    this[15] = unescape(DecodeString("vAY9F6ZP7Io="));

}

/* Code generated function */
function CreateListLeftHtml15()
{
    this.length = 16;
    this[0] = '<span class=\"quiz_answer_class\">Síndrome de Conn Hiperaldosteronismo 1rio (HAP)</span>';
    this[1] = '<span class=\"quiz_answer_class\">Estrés Embara Enf de coushing Tumor suprarrenal pituitario</span>';
    this[2] = '<span class=\"quiz_answer_class\">Síndrome de secresion inadecuada de.......</span>';
    this[3] = '<span class=\"quiz_answer_class\">Acromegalia</span>';
    this[4] = '<span class=\"quiz_answer_class\">Parto </span>';
    this[5] = '<span class=\"quiz_answer_class\">hiperpituitarismo </span>';
    this[6] = '<span class=\"quiz_answer_class\">cáncer paratiroideo Nefropa</span>';
    this[7] = '<span class=\"quiz_answer_class\">Mucho en  infeccion   bacteriana   sistémica (bacteremia meningitis) y poco en quemadura traumatismo vz > Util para diff entre infección infección bacteriana de otras causas de inlamacion</span>';
    this[8] = '<span class=\"quiz_answer_class\">Addison Hemorragia</span>';
    this[9] = '<span class=\"quiz_answer_class\">Hepatopa  Leucemia </span>';
    this[10] = '<span class=\"quiz_answer_class\">Cancer Testicular no seminomatoso, hepatocelular 1rio</span>';
    this[11] = '<span class=\"quiz_answer_class\">Cancer Prostático </span>';
    this[12] = '<span class=\"quiz_answer_class\">Cancer digestivo colonrectal</span>';
    this[13] = '<span class=\"quiz_answer_class\">cancer de mama </span>';
    this[14] = '<span class=\"quiz_answer_class\">Cancer de ovario </span>';
    this[15] = '<span class=\"quiz_answer_class\">Cancer de pancreas </span>';

}





