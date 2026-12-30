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

    var listLeft2;
    var listLeftHtml2;
    var listRight2;
    var orderLeft2;
    var orderRight2;



$(document).ready(function ()
{
	const questionIndex = 2;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft2 = new CreateListLeft2();
    listLeftHtml2 = new CreateListLeftHtml2();
    listRight2 = new CreateListRight2();
    orderLeft2 = new ShuffleMatchingOrder(listLeft2.length);
    orderRight2 = new ShuffleMatchingOrder(listRight2.length);
    var hideLeftDropdown = false;
    var textHtml = CreateMatchingLists(listLeft2, listLeftHtml2, listRight2, orderLeft2, orderRight2, "idDD2", textSelect, hideLeftDropdown);
    $('#matching2').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft2);
    var maxRightSize = GetMaxSizeRightColumn(listRight2);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft2, "idDD2", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft2, "idDD2", hideLeftDropdown);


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
function InitQuestion3()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 2;
    var weight = DecodeNumber('HfzPSKmeRmM=', 532, 0, 99999);
    var numOfAnswers = 6;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('HfzPSKmeRmM=', 532, -1000, 1000),DecodeDecimal('U5sqGGQUBtA=', 532, -1000, 1000),DecodeDecimal('U5sqGGQUBtA=', 532, -1000, 1000));
    question.num = 3;
    question.answers.length = 0;
    question.shortTextQuestion = "Relaciona el marcador tumoral con su abreviacion ";
    question.noChoice = false;
    for (i = 0; i < orderLeft2.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD2", i);
        choice[1] = GetSelextedItemRight("idDD2", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft2.length; j++)
        {
            if (listLeft2[j] === choice[0])
            {
                valuation.push(listRight2[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion3()
{
    ClearMatching("idDD2", 0);
    ClearMatching("idDD2", 1);
    ClearMatching("idDD2", 2);
    ClearMatching("idDD2", 3);
    ClearMatching("idDD2", 4);
    ClearMatching("idDD2", 5);

}


/* Code generated function */
function CreateListLeft2()
{
    this.length = 6;
    this[0] = unescape(DecodeString("ug+0u6f36t0="));
    this[1] = unescape(DecodeString("oYN/y7rjkLwo75DJ55Wy+Q=="));
    this[2] = unescape(DecodeString("jW5XvXpWUUo="));
    this[3] = unescape(DecodeString("ktl1i1Wa3/0="));
    this[4] = unescape(DecodeString("sD9L00j7IuE="));
    this[5] = unescape(DecodeString("iNHNK1yURqI="));

}

/* Code generated function */
function CreateListRight2()
{
    this.length = 6;
    this[0] = unescape(DecodeString("7U/U7lcc907+Ousph/V/+6aUbBQ="));
    this[1] = unescape(DecodeString("uUmNZG8a/OfgZq3eZ19/axu7B7sF2jftd+2KanbJs3DLCbl2"));
    this[2] = unescape(DecodeString("MOjIfOvZAoFFGeS/7pNHG+CLBX9b7KC6zSbNKw=="));
    this[3] = unescape(DecodeString("1IvuMG5zlktqOkL1ICfu4MUaW25HgTspePIWFA=="));
    this[4] = unescape(DecodeString("O/ytc1ly6bIo/DcvyLFbmypiajUs/dIaVmzZgQ=="));
    this[5] = unescape(DecodeString("4TOce1TswmpleIqYpKnFrAY40U6kU7UagFLg2rm4UF0="));

}

/* Code generated function */
function CreateListLeftHtml2()
{
    this.length = 6;

}





