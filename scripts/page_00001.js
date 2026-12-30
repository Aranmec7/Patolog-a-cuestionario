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

    var listLeft0;
    var listLeftHtml0;
    var listRight0;
    var orderLeft0;
    var orderRight0;



$(document).ready(function ()
{
	const questionIndex = 0;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft0 = new CreateListLeft0();
    listLeftHtml0 = new CreateListLeftHtml0();
    listRight0 = new CreateListRight0();
    orderLeft0 = new ShuffleMatchingOrder(listLeft0.length);
    orderRight0 = new ShuffleMatchingOrder(listRight0.length);
    var hideLeftDropdown = false;
    var textHtml = CreateMatchingLists(listLeft0, listLeftHtml0, listRight0, orderLeft0, orderRight0, "idDD0", textSelect, hideLeftDropdown);
    $('#matching0').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft0);
    var maxRightSize = GetMaxSizeRightColumn(listRight0);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft0, "idDD0", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft0, "idDD0", hideLeftDropdown);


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
function InitQuestion1()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 0;
    var weight = DecodeNumber('E5owidscUI4=', 17, 0, 99999);
    var numOfAnswers = 21;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('N2uPnWna9do=', 854, -1000, 1000),DecodeDecimal('Pmqg6yqudqw=', 854, -1000, 1000),DecodeDecimal('Pmqg6yqudqw=', 854, -1000, 1000));
    question.num = 1;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione el nombre con su abreviación ";
    question.noChoice = false;
    for (i = 0; i < orderLeft0.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD0", i);
        choice[1] = GetSelextedItemRight("idDD0", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft0.length; j++)
        {
            if (listLeft0[j] === choice[0])
            {
                valuation.push(listRight0[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion1()
{
    ClearMatching("idDD0", 0);
    ClearMatching("idDD0", 1);
    ClearMatching("idDD0", 2);
    ClearMatching("idDD0", 3);
    ClearMatching("idDD0", 4);
    ClearMatching("idDD0", 5);
    ClearMatching("idDD0", 6);
    ClearMatching("idDD0", 7);
    ClearMatching("idDD0", 8);
    ClearMatching("idDD0", 9);
    ClearMatching("idDD0", 10);
    ClearMatching("idDD0", 11);
    ClearMatching("idDD0", 12);
    ClearMatching("idDD0", 13);
    ClearMatching("idDD0", 14);
    ClearMatching("idDD0", 15);
    ClearMatching("idDD0", 16);
    ClearMatching("idDD0", 17);
    ClearMatching("idDD0", 18);
    ClearMatching("idDD0", 19);
    ClearMatching("idDD0", 20);

}


/* Code generated function */
function CreateListLeft0()
{
    this.length = 21;
    this[0] = unescape(DecodeString("E9x0AO+HtDvTjW8W"));
    this[1] = unescape(DecodeString("pQUTsNj6sgY="));
    this[2] = unescape(DecodeString("UCdXeinFi4w="));
    this[3] = unescape(DecodeString("hJxQRJ6zsR0="));
    this[4] = unescape(DecodeString("n0ED1Tf3CQ8="));
    this[5] = unescape(DecodeString("wTMWQE9PFUc="));
    this[6] = unescape(DecodeString("4S5MgH+wowE="));
    this[7] = unescape(DecodeString("aP1dNxtbp6c="));
    this[8] = unescape(DecodeString("ZNQ/D5Qyevk="));
    this[9] = unescape(DecodeString("GEbhEPbKxgw="));
    this[10] = unescape(DecodeString("N/iifPzxjgw="));
    this[11] = unescape(DecodeString("8hM+SBDQeIFtHALl"));
    this[12] = unescape(DecodeString("3VkJcECUPWcwxZ8l"));
    this[13] = unescape(DecodeString("Qu9+C8LeRdQ="));
    this[14] = unescape(DecodeString("PuGP+HNuA4s="));
    this[15] = unescape(DecodeString("16vLhJWcF9U="));
    this[16] = unescape(DecodeString("U+gHqtYfry0="));
    this[17] = unescape(DecodeString("6tEfhF1ZiWI="));
    this[18] = unescape(DecodeString("LzWu2gKV/aFRzRfxhtAn4Q=="));
    this[19] = unescape(DecodeString("S/FOlp1X0Q4="));
    this[20] = unescape(DecodeString("HUVkl8HECec="));

}

/* Code generated function */
function CreateListRight0()
{
    this.length = 21;
    this[0] = unescape(DecodeString("3zaovus+eTvTqLR6YVFEsuIvZGy/uN2WeCTPgKbLCevKnn1iyH7ACA=="));
    this[1] = unescape(DecodeString("ZJjg785RFQQdMY4M/oSBiI9HK19Y51COSwOVZPsLpYkmrhTM"));
    this[2] = unescape(DecodeString("yU/Ov1OVQyYsJgFmaUOMMosW4EQuIIhbn1yNtA=="));
    this[3] = unescape(DecodeString("MT893g2QGa5B/kNN"));
    this[4] = unescape(DecodeString("5+Y/EsG/bcJsbs12"));
    this[5] = unescape(DecodeString("uI+Js9jPm76CxUjc"));
    this[6] = unescape(DecodeString("VRfIaSrmDnwy2mFy"));
    this[7] = unescape(DecodeString("ZUAUti+ftiIPGpv4uBLl/BhIJMMDJKecBRVgSzQQd4TW2aelvorS7w=="));
    this[8] = unescape(DecodeString("3NJiEimhrNpPhFtKcR9Dc6NIeysuHxxrDv40rIrQSl0Mm7i8"));
    this[9] = unescape(DecodeString("ArQwzlcex9ZnAiBAisyNBv6Ww26l7bSYHR0f6DR69pKqwpIn+5sHUHq6NE0YdPbD"));
    this[10] = unescape(DecodeString("q+xeITzrOYTp06cVE5pbgQ=="));
    this[11] = unescape(DecodeString("eWD5I6y6VQ8XuwwAZ4xhfg=="));
    this[12] = unescape(DecodeString("Fg0xVuba+Jeq325klde5aRFn/eo/KU7J"));
    this[13] = unescape(DecodeString("O22vLCAJ+wg="));
    this[14] = unescape(DecodeString("iwM9/c33884F0aMq"));
    this[15] = unescape(DecodeString("k0kxgvGTgfYs0OL+0rB2ECl0+7dImxNttyKTc2iZmMGerP1s"));
    this[16] = unescape(DecodeString("Gf/pfY58deK78aWvcqY3P/1O7e0="));
    this[17] = unescape(DecodeString("32kTSnSkBzTg6nWz"));
    this[18] = unescape(DecodeString("SQOJPFMNWBxwwME4eiYw+rx1N1Yrckmt+YzWOp2fNxcX+tHTmECOyA=="));
    this[19] = unescape(DecodeString("1Ddx36xDDp3XtZLObO+RZw=="));
    this[20] = unescape(DecodeString("iAiOnvitouM="));

}

/* Code generated function */
function CreateListLeftHtml0()
{
    this.length = 21;

}





