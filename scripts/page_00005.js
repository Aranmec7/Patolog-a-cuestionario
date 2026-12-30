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

    var listLeft4;
    var listLeftHtml4;
    var listRight4;
    var orderLeft4;
    var orderRight4;



$(document).ready(function ()
{
	const questionIndex = 4;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft4 = new CreateListLeft4();
    listLeftHtml4 = new CreateListLeftHtml4();
    listRight4 = new CreateListRight4();
    orderLeft4 = new ShuffleMatchingOrder(listLeft4.length);
    orderRight4 = new ShuffleMatchingOrder(listRight4.length);
    var hideLeftDropdown = true;
    var textHtml = CreateMatchingLists(listLeft4, listLeftHtml4, listRight4, orderLeft4, orderRight4, "idDD4", textSelect, hideLeftDropdown);
    $('#matching4').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft4);
    var maxRightSize = GetMaxSizeRightColumn(listRight4);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft4, "idDD4", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft4, "idDD4", hideLeftDropdown);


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
function InitQuestion5()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 4;
    var weight = DecodeNumber('03oI2UoeNxA=', 824, 0, 99999);
    var numOfAnswers = 4;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('03oI2UoeNxA=', 824, -1000, 1000),DecodeDecimal('P3Z/2cOTQuY=', 824, -1000, 1000),DecodeDecimal('P3Z/2cOTQuY=', 824, -1000, 1000));
    question.num = 5;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione la vitamina o proteina con su funcion ";
    question.noChoice = false;
    for (i = 0; i < orderLeft4.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD4", i);
        choice[1] = GetSelextedItemRight("idDD4", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft4.length; j++)
        {
            if (listLeft4[j] === choice[0])
            {
                valuation.push(listRight4[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion5()
{
    ClearMatching("idDD4", 0);
    ClearMatching("idDD4", 1);
    ClearMatching("idDD4", 2);
    ClearMatching("idDD4", 3);

}


/* Code generated function */
function CreateListLeft4()
{
    this.length = 4;
    this[0] = 'Match 1';
    this[1] = 'Match 2';
    this[2] = 'Match 3';
    this[3] = 'Match 4';

}

/* Code generated function */
function CreateListRight4()
{
    this.length = 4;
    this[0] = unescape(DecodeString("3SxTM0fU4m4="));
    this[1] = unescape(DecodeString("757D95xhyoE="));
    this[2] = unescape(DecodeString("SCuaiQaNsgI="));
    this[3] = unescape(DecodeString("TxJrk4zrVPw="));

}

/* Code generated function */
function CreateListLeftHtml4()
{
    this.length = 4;
    this[0] = '<span class=\"quiz_answer_class\">GR absorbe  THF  Síntesis de  metionina/ DNA (junto con THF), </span>';
    this[1] = '<span class=\"quiz_answer_class\">Metabolismos de aa  Tranferencia de compuestos de un cabono </span>';
    this[2] = '<span class=\"quiz_answer_class\">reabsorción de CaP Secre insu</span>';
    this[3] = '<span class=\"quiz_answer_class\">U junto con BHCG para ver riesgo de  Aborto Emba ectópico Down</span>';

}





