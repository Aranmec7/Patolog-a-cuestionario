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

    var listLeft6;
    var listLeftHtml6;
    var listRight6;
    var orderLeft6;
    var orderRight6;



$(document).ready(function ()
{
	const questionIndex = 6;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft6 = new CreateListLeft6();
    listLeftHtml6 = new CreateListLeftHtml6();
    listRight6 = new CreateListRight6();
    orderLeft6 = new ShuffleMatchingOrder(listLeft6.length);
    orderRight6 = new ShuffleMatchingOrder(listRight6.length);
    var hideLeftDropdown = true;
    var textHtml = CreateMatchingLists(listLeft6, listLeftHtml6, listRight6, orderLeft6, orderRight6, "idDD6", textSelect, hideLeftDropdown);
    $('#matching6').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft6);
    var maxRightSize = GetMaxSizeRightColumn(listRight6);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft6, "idDD6", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft6, "idDD6", hideLeftDropdown);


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
function InitQuestion7()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 6;
    var weight = DecodeNumber('1wvvBa51vTQ=', 234, 0, 99999);
    var numOfAnswers = 5;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('1wvvBa51vTQ=', 234, -1000, 1000),DecodeDecimal('w6YehX6yvjc=', 234, -1000, 1000),DecodeDecimal('w6YehX6yvjc=', 234, -1000, 1000));
    question.num = 7;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione la hormona sexual con sus causas de valor bajo ";
    question.noChoice = false;
    for (i = 0; i < orderLeft6.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD6", i);
        choice[1] = GetSelextedItemRight("idDD6", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft6.length; j++)
        {
            if (listLeft6[j] === choice[0])
            {
                valuation.push(listRight6[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion7()
{
    ClearMatching("idDD6", 0);
    ClearMatching("idDD6", 1);
    ClearMatching("idDD6", 2);
    ClearMatching("idDD6", 3);
    ClearMatching("idDD6", 4);

}


/* Code generated function */
function CreateListLeft6()
{
    this.length = 5;
    this[0] = 'Match 1';
    this[1] = 'Match 2';
    this[2] = 'Match 3';
    this[3] = 'Match 4';
    this[4] = 'Match 5';

}

/* Code generated function */
function CreateListRight6()
{
    this.length = 5;
    this[0] = unescape(DecodeString("r5o65j3/G6cAULZn"));
    this[1] = unescape(DecodeString("hJxQRJ6zsR0="));
    this[2] = unescape(DecodeString("e06hzX1Y6PMd0k0n"));
    this[3] = unescape(DecodeString("wTMWQE9PFUc="));
    this[4] = unescape(DecodeString("4S5MgH+wowE="));

}

/* Code generated function */
function CreateListLeftHtml6()
{
    this.length = 5;
    this[0] = '<span class=\"quiz_answer_class\">Anticonceptivos  Hipo pituitarismo </span>';
    this[1] = '<span class=\"quiz_answer_class\">Amenorrea  Esterilidad  Menopa Menstrua</span>';
    this[2] = '<span class=\"quiz_answer_class\">Aborto espontaneo</span>';
    this[3] = '<span class=\"quiz_answer_class\">Hipopituitarismo</span>';
    this[4] = '<span class=\"quiz_answer_class\">Cirrosis  nefropa</span>';

}





