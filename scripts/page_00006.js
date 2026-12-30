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

    var listLeft5;
    var listLeftHtml5;
    var listRight5;
    var orderLeft5;
    var orderRight5;



$(document).ready(function ()
{
	const questionIndex = 5;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft5 = new CreateListLeft5();
    listLeftHtml5 = new CreateListLeftHtml5();
    listRight5 = new CreateListRight5();
    orderLeft5 = new ShuffleMatchingOrder(listLeft5.length);
    orderRight5 = new ShuffleMatchingOrder(listRight5.length);
    var hideLeftDropdown = true;
    var textHtml = CreateMatchingLists(listLeft5, listLeftHtml5, listRight5, orderLeft5, orderRight5, "idDD5", textSelect, hideLeftDropdown);
    $('#matching5').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft5);
    var maxRightSize = GetMaxSizeRightColumn(listRight5);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft5, "idDD5", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft5, "idDD5", hideLeftDropdown);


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
function InitQuestion6()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 5;
    var weight = DecodeNumber('15LiXHGcTeQ=', 1029, 0, 99999);
    var numOfAnswers = 10;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('15LiXHGcTeQ=', 1029, -1000, 1000),DecodeDecimal('4ZUrAezzKO4=', 1029, -1000, 1000),DecodeDecimal('4ZUrAezzKO4=', 1029, -1000, 1000));
    question.num = 6;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione  hormona, vitamina o proteina  con su caracteristica ";
    question.noChoice = false;
    for (i = 0; i < orderLeft5.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD5", i);
        choice[1] = GetSelextedItemRight("idDD5", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft5.length; j++)
        {
            if (listLeft5[j] === choice[0])
            {
                valuation.push(listRight5[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion6()
{
    ClearMatching("idDD5", 0);
    ClearMatching("idDD5", 1);
    ClearMatching("idDD5", 2);
    ClearMatching("idDD5", 3);
    ClearMatching("idDD5", 4);
    ClearMatching("idDD5", 5);
    ClearMatching("idDD5", 6);
    ClearMatching("idDD5", 7);
    ClearMatching("idDD5", 8);
    ClearMatching("idDD5", 9);

}


/* Code generated function */
function CreateListLeft5()
{
    this.length = 10;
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

}

/* Code generated function */
function CreateListRight5()
{
    this.length = 10;
    this[0] = unescape(DecodeString("3SxTM0fU4m4="));
    this[1] = unescape(DecodeString("757D95xhyoE="));
    this[2] = unescape(DecodeString("SCuaiQaNsgI="));
    this[3] = unescape(DecodeString("TxJrk4zrVPw="));
    this[4] = unescape(DecodeString("NImS9F+tXoNBVqT8"));
    this[5] = unescape(DecodeString("P3PYXoy/C8V9D6uDldjJEFkJeh5hhwXw"));
    this[6] = unescape(DecodeString("16vLhJWcF9U="));
    this[7] = unescape(DecodeString("mrbcUB//DIs="));
    this[8] = unescape(DecodeString("S/FOlp1X0Q4="));
    this[9] = unescape(DecodeString("HUVkl8HECec="));

}

/* Code generated function */
function CreateListLeftHtml5()
{
    this.length = 10;
    this[0] = '<span class=\"quiz_answer_class\">Hígado almacena x 5 años > no need comerla de carnes-lacteos </span>';
    this[1] = '<span class=\"quiz_answer_class\">Monoglutamica (animal +c)  Poliglutamico (vegetal). Almacen hígado 4 meces GR definitivo </span>';
    this[2] = '<span class=\"quiz_answer_class\">CHOL UV estimula síntesis</span>';
    this[3] = '<span class=\"quiz_answer_class\">Prod en placenta desde el dia 30 de embarazo </span>';
    this[4] = '<span class=\"quiz_answer_class\">formas séricas:    Unida a AMG  no detectable  Unida a ACT Libre (no ti AE)) = 25 &#37;  ........  incuye a las dos ultimas <10 ng/mL. Fx: proteolisar prot de liq seminal </span>';
    this[5] = '<span class=\"quiz_answer_class\">gl suprarrenal </span>';
    this[6] = '<span class=\"quiz_answer_class\">Hipotálamo (pituitaria almacena)</span>';
    this[7] = '<span class=\"quiz_answer_class\">Pituitaria</span>';
    this[8] = '<span class=\"quiz_answer_class\">Cell C de tiroides y diversas cell durante inflamación </span>';
    this[9] = '<span class=\"quiz_answer_class\">Cell yuxtaglomerulares del riñón</span>';

}





