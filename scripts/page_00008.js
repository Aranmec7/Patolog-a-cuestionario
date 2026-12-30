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

    var listLeft7;
    var listLeftHtml7;
    var listRight7;
    var orderLeft7;
    var orderRight7;



$(document).ready(function ()
{
	const questionIndex = 7;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft7 = new CreateListLeft7();
    listLeftHtml7 = new CreateListLeftHtml7();
    listRight7 = new CreateListRight7();
    orderLeft7 = new ShuffleMatchingOrder(listLeft7.length);
    orderRight7 = new ShuffleMatchingOrder(listRight7.length);
    var hideLeftDropdown = true;
    var textHtml = CreateMatchingLists(listLeft7, listLeftHtml7, listRight7, orderLeft7, orderRight7, "idDD7", textSelect, hideLeftDropdown);
    $('#matching7').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft7);
    var maxRightSize = GetMaxSizeRightColumn(listRight7);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft7, "idDD7", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft7, "idDD7", hideLeftDropdown);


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
function InitQuestion8()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 7;
    var weight = DecodeNumber('kzuZOaU0FGo=', 440, 0, 99999);
    var numOfAnswers = 3;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('kzuZOaU0FGo=', 440, -1000, 1000),DecodeDecimal('As9gfvfvOAo=', 440, -1000, 1000),DecodeDecimal('As9gfvfvOAo=', 440, -1000, 1000));
    question.num = 8;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione la hormona sexual con su valor aumentado";
    question.noChoice = false;
    for (i = 0; i < orderLeft7.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD7", i);
        choice[1] = GetSelextedItemRight("idDD7", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft7.length; j++)
        {
            if (listLeft7[j] === choice[0])
            {
                valuation.push(listRight7[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion8()
{
    ClearMatching("idDD7", 0);
    ClearMatching("idDD7", 1);
    ClearMatching("idDD7", 2);

}


/* Code generated function */
function CreateListLeft7()
{
    this.length = 3;
    this[0] = 'Match 1';
    this[1] = 'Match 2';
    this[2] = 'Match 3';

}

/* Code generated function */
function CreateListRight7()
{
    this.length = 3;
    this[0] = unescape(DecodeString("KXaH0Hhf4Mg="));
    this[1] = unescape(DecodeString("PCyS4lkCG7io8FW6mFnxSQ=="));
    this[2] = unescape(DecodeString("4S5MgH+wowE="));

}

/* Code generated function */
function CreateListLeftHtml7()
{
    this.length = 3;
    this[0] = '<span class=\"quiz_answer_class\">Ovario poliquistico</span>';
    this[1] = '<span class=\"quiz_answer_class\">Buena Gestación </span>';
    this[2] = '<span class=\"quiz_answer_class\">Tumor testicular  Hiperpalsia adrenal </span>';

}





