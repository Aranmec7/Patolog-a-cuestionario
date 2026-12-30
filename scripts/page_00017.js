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

    var listLeft16;
    var listLeftHtml16;
    var listRight16;
    var orderLeft16;
    var orderRight16;



$(document).ready(function ()
{
	const questionIndex = 16;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft16 = new CreateListLeft16();
    listLeftHtml16 = new CreateListLeftHtml16();
    listRight16 = new CreateListRight16();
    orderLeft16 = new ShuffleMatchingOrder(listLeft16.length);
    orderRight16 = new ShuffleMatchingOrder(listRight16.length);
    var hideLeftDropdown = false;
    var textHtml = CreateMatchingLists(listLeft16, listLeftHtml16, listRight16, orderLeft16, orderRight16, "idDD16", textSelect, hideLeftDropdown);
    $('#matching16').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft16);
    var maxRightSize = GetMaxSizeRightColumn(listRight16);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft16, "idDD16", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft16, "idDD16", hideLeftDropdown);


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
function InitQuestion17()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 16;
    var weight = DecodeNumber('luucv1wqLJY=', 401, 0, 99999);
    var numOfAnswers = 31;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('luucv1wqLJY=', 401, -1000, 1000),DecodeDecimal('NkWgCHQa/ns=', 401, -1000, 1000),DecodeDecimal('NkWgCHQa/ns=', 401, -1000, 1000));
    question.num = 17;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione la hormona vitamina prot o marcador tumoral con su valor de referencia ";
    question.noChoice = false;
    for (i = 0; i < orderLeft16.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD16", i);
        choice[1] = GetSelextedItemRight("idDD16", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft16.length; j++)
        {
            if (listLeft16[j] === choice[0])
            {
                valuation.push(listRight16[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion17()
{
    ClearMatching("idDD16", 0);
    ClearMatching("idDD16", 1);
    ClearMatching("idDD16", 2);
    ClearMatching("idDD16", 3);
    ClearMatching("idDD16", 4);
    ClearMatching("idDD16", 5);
    ClearMatching("idDD16", 6);
    ClearMatching("idDD16", 7);
    ClearMatching("idDD16", 8);
    ClearMatching("idDD16", 9);
    ClearMatching("idDD16", 10);
    ClearMatching("idDD16", 11);
    ClearMatching("idDD16", 12);
    ClearMatching("idDD16", 13);
    ClearMatching("idDD16", 14);
    ClearMatching("idDD16", 15);
    ClearMatching("idDD16", 16);
    ClearMatching("idDD16", 17);
    ClearMatching("idDD16", 18);
    ClearMatching("idDD16", 19);
    ClearMatching("idDD16", 20);
    ClearMatching("idDD16", 21);
    ClearMatching("idDD16", 22);
    ClearMatching("idDD16", 23);
    ClearMatching("idDD16", 24);
    ClearMatching("idDD16", 25);
    ClearMatching("idDD16", 26);
    ClearMatching("idDD16", 27);
    ClearMatching("idDD16", 28);
    ClearMatching("idDD16", 29);
    ClearMatching("idDD16", 30);

}


/* Code generated function */
function CreateListLeft16()
{
    this.length = 31;
    this[0] = unescape(DecodeString("B1Ys1hN8MHCYx7hlFwssPQ=="));
    this[1] = unescape(DecodeString("UJt4PvWMsyFH+JEhfcByUg=="));
    this[2] = unescape(DecodeString("o4he63amHeEZtOo9WrdIVw=="));
    this[3] = unescape(DecodeString("jetN0fz9Rdnle60R"));
    this[4] = unescape(DecodeString("EcvQFhLD6iLg7u3j"));
    this[5] = unescape(DecodeString("FPRqSmD+tAnuhDX+KUNAtf/+/hwHZljN7r2ISw=="));
    this[6] = unescape(DecodeString("UrZjUv1kWN+LFtl15xjQXezkFx+fW6izo1Hhyg=="));
    this[7] = unescape(DecodeString("NA6sZV8fyoyrQK8VAYddqw=="));
    this[8] = unescape(DecodeString("UmRXp5+HW6ufGljt"));
    this[9] = unescape(DecodeString("ZfkwGgNoZxdmLi4he7pMIg=="));
    this[10] = unescape(DecodeString("aX1+kuCk3XeicHTjpFgbTw=="));
    this[11] = unescape(DecodeString("61g47RsogS0sXqGwQGROkw=="));
    this[12] = unescape(DecodeString("EDy17X6J/TjXAbDY+oJ8+Q=="));
    this[13] = unescape(DecodeString("kxXpK+Jo3ASq3cTJ"));
    this[14] = unescape(DecodeString("iAbpHNxUSeu9g0/F"));
    this[15] = unescape(DecodeString("ao7ukn0dZ/j1eyNo"));
    this[16] = unescape(DecodeString("ya1bQYoEJYqw+nOG"));
    this[17] = unescape(DecodeString("tvdBL13H/IdQfKVbfTeV1Aq97XMFdbW/Q3ywjYVt7cEIxo2LDPqtDw=="));
    this[18] = unescape(DecodeString("G6vS/Vi4pmx6xHfG"));
    this[19] = unescape(DecodeString("Df2GVYyz1r59QA9D"));
    this[20] = unescape(DecodeString("B52Cgxv/x/K5IplZYKR+TA=="));
    this[21] = unescape(DecodeString("Pnn95GfFzizI/mTXJy0qNQ=="));
    this[22] = unescape(DecodeString("bu6001bhFFzr+8u+VsnkQQ=="));
    this[23] = unescape(DecodeString("lUQLxlkLhGAvTS0a"));
    this[24] = unescape(DecodeString("mPbozcjD5dBL3s8GuYLreA=="));
    this[25] = unescape(DecodeString("v7prE9xUS9Y="));
    this[26] = unescape(DecodeString("Iw8jwZIvKLqtxeGh"));
    this[27] = unescape(DecodeString("EIhr9w97BZWC7arn"));
    this[28] = unescape(DecodeString("a+E+1cr3XxY="));
    this[29] = unescape(DecodeString("9V/2YrL7j4lRmjK5"));
    this[30] = unescape(DecodeString("7R8A4hO6L9zqe2Zh"));

}

/* Code generated function */
function CreateListRight16()
{
    this.length = 31;
    this[0] = unescape(DecodeString("pQUTsNj6sgY="));
    this[1] = unescape(DecodeString("UCdXeinFi4w="));
    this[2] = unescape(DecodeString("hJxQRJ6zsR0="));
    this[3] = unescape(DecodeString("n0ED1Tf3CQ8="));
    this[4] = unescape(DecodeString("wTMWQE9PFUc="));
    this[5] = unescape(DecodeString("aP1dNxtbp6c="));
    this[6] = unescape(DecodeString("4S5MgH+wowE="));
    this[7] = unescape(DecodeString("GEbhEPbKxgw="));
    this[8] = unescape(DecodeString("N/iifPzxjgw="));
    this[9] = unescape(DecodeString("4YblA0xlEOo="));
    this[10] = unescape(DecodeString("tc1izQ3y4qo="));
    this[11] = unescape(DecodeString("zTHMfqLR2G8="));
    this[12] = unescape(DecodeString("pa1JOGvH66Y="));
    this[13] = unescape(DecodeString("Vp+JSdrtEjF8RjQa"));
    this[14] = unescape(DecodeString("HgDjvnrUzuEihpDn"));
    this[15] = unescape(DecodeString("16vLhJWcF9U="));
    this[16] = unescape(DecodeString("U+gHqtYfry0="));
    this[17] = unescape(DecodeString("6tEfhF1ZiWI="));
    this[18] = unescape(DecodeString("vuR7aHVYtdc="));
    this[19] = unescape(DecodeString("S/FOlp1X0Q4="));
    this[20] = unescape(DecodeString("HUVkl8HECec="));
    this[21] = unescape(DecodeString("3SxTM0fU4m4="));
    this[22] = unescape(DecodeString("757D95xhyoE="));
    this[23] = unescape(DecodeString("SCuaiQaNsgI="));
    this[24] = unescape(DecodeString("ug+0u6f36t0="));
    this[25] = unescape(DecodeString("xpWFHGyltixDCClB"));
    this[26] = unescape(DecodeString("QTCN9EDFbl+VGAOd"));
    this[27] = unescape(DecodeString("jW5XvXpWUUo="));
    this[28] = unescape(DecodeString("d//rhW8QWW0="));
    this[29] = unescape(DecodeString("KbXLIz7UVJo="));
    this[30] = unescape(DecodeString("vAY9F6ZP7Io="));

}

/* Code generated function */
function CreateListLeftHtml16()
{
    this.length = 31;

}





