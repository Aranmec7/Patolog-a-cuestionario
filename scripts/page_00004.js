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

    var listLeft3;
    var listLeftHtml3;
    var listRight3;
    var orderLeft3;
    var orderRight3;



$(document).ready(function ()
{
	const questionIndex = 3;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	    listLeft3 = new CreateListLeft3();
    listLeftHtml3 = new CreateListLeftHtml3();
    listRight3 = new CreateListRight3();
    orderLeft3 = new ShuffleMatchingOrder(listLeft3.length);
    orderRight3 = new ShuffleMatchingOrder(listRight3.length);
    var hideLeftDropdown = true;
    var textHtml = CreateMatchingLists(listLeft3, listLeftHtml3, listRight3, orderLeft3, orderRight3, "idDD3", textSelect, hideLeftDropdown);
    $('#matching3').html(textHtml);
    var maxLeftSize = GetMaxSizeLeftColumn(listLeft3);
    var maxRightSize = GetMaxSizeRightColumn(listRight3);
    var leftWidth = maxLeftSize * 10;
    var rightWidth = maxRightSize * 10;
    ManageMatchingEvents(listLeft3, "idDD3", leftWidth, rightWidth, options.matchingLockLeftCol);
    SetDefaultLeftColumn(listLeft3, "idDD3", hideLeftDropdown);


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
function InitQuestion4()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 3;
    var weight = DecodeNumber('njHmyB4Vg9c=', 260, 0, 99999);
    var numOfAnswers = 21;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('njHmyB4Vg9c=', 260, -1000, 1000),DecodeDecimal('VDJJn2pYg5s=', 260, -1000, 1000),DecodeDecimal('VDJJn2pYg5s=', 260, -1000, 1000));
    question.num = 4;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione cada hormona con su fx ";
    question.noChoice = false;
    for (i = 0; i < orderLeft3.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD3", i);
        choice[1] = GetSelextedItemRight("idDD3", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft3.length; j++)
        {
            if (listLeft3[j] === choice[0])
            {
                valuation.push(listRight3[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}


/* Code generated function */
function ClearQuestion4()
{
    ClearMatching("idDD3", 0);
    ClearMatching("idDD3", 1);
    ClearMatching("idDD3", 2);
    ClearMatching("idDD3", 3);
    ClearMatching("idDD3", 4);
    ClearMatching("idDD3", 5);
    ClearMatching("idDD3", 6);
    ClearMatching("idDD3", 7);
    ClearMatching("idDD3", 8);
    ClearMatching("idDD3", 9);
    ClearMatching("idDD3", 10);
    ClearMatching("idDD3", 11);
    ClearMatching("idDD3", 12);
    ClearMatching("idDD3", 13);
    ClearMatching("idDD3", 14);
    ClearMatching("idDD3", 15);
    ClearMatching("idDD3", 16);
    ClearMatching("idDD3", 17);
    ClearMatching("idDD3", 18);
    ClearMatching("idDD3", 19);
    ClearMatching("idDD3", 20);

}


/* Code generated function */
function CreateListLeft3()
{
    this.length = 21;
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
    this[16] = 'Match 17';
    this[17] = 'Match 18';
    this[18] = 'Match 19';
    this[19] = 'Match 20';
    this[20] = 'Match 21';

}

/* Code generated function */
function CreateListRight3()
{
    this.length = 21;
    this[0] = unescape(DecodeString("pQUTsNj6sgY="));
    this[1] = unescape(DecodeString("UCdXeinFi4w="));
    this[2] = unescape(DecodeString("hJxQRJ6zsR0="));
    this[3] = unescape(DecodeString("n0ED1Tf3CQ8="));
    this[4] = unescape(DecodeString("wTMWQE9PFUc="));
    this[5] = unescape(DecodeString("4S5MgH+wowE="));
    this[6] = unescape(DecodeString("aP1dNxtbp6c="));
    this[7] = unescape(DecodeString("ZNQ/D5Qyevk="));
    this[8] = unescape(DecodeString("GEbhEPbKxgw="));
    this[9] = unescape(DecodeString("N/iifPzxjgw="));
    this[10] = unescape(DecodeString("JpJ5y/q3NaM="));
    this[11] = unescape(DecodeString("zTHMfqLR2G8="));
    this[12] = unescape(DecodeString("pa1JOGvH66Y="));
    this[13] = unescape(DecodeString("po+q6sNLQ03lDReC"));
    this[14] = unescape(DecodeString("gzCgHXkbmGw="));
    this[15] = unescape(DecodeString("16vLhJWcF9U="));
    this[16] = unescape(DecodeString("U+gHqtYfry0="));
    this[17] = unescape(DecodeString("6tEfhF1ZiWI="));
    this[18] = unescape(DecodeString("vuR7aHVYtdc="));
    this[19] = unescape(DecodeString("S/FOlp1X0Q4="));
    this[20] = unescape(DecodeString("HUVkl8HECec="));

}

/* Code generated function */
function CreateListLeftHtml3()
{
    this.length = 21;
    this[0] = '<span class=\"quiz_answer_class\">Estimula espermatogénesis (junto con LH y  TEST) maduración de folículos ováricos </span>';
    this[1] = '<span class=\"quiz_answer_class\">Estumula: secreción de TEST, Ovulacion  prod de P4, formación de cp luteo</span>';
    this[2] = '<span class=\"quiz_answer_class\">Principal estrógeno de etapa reproductiva  Junto con P4:, estimula crecimiento de endometrio </span>';
    this[3] = '<span class=\"quiz_answer_class\">Producida en  luteo Prepara endomentrio para implantar embrión </span>';
    this[4] = '<span class=\"quiz_answer_class\">Mantiene lactancia  inh secre de GnRH  </span>';
    this[5] = '<span class=\"quiz_answer_class\">98&#37; unido a SHBG y alb,   Secretado por cell  Leydig  hombre y teca de folículo</span>';
    this[6] = '<span class=\"quiz_answer_class\">Mantiene luteo  hasta que placenta de E2P4</span>';
    this[7] = '<span class=\"quiz_answer_class\">Si baja T4/T3  se libera de hipotálamo >  Estimula secresion de TSH x pituitaria</span>';
    this[8] = '<span class=\"quiz_answer_class\">CAPTACIÓN de yodo x tiroides. Proteolisa TG para liberar T4 y T3  </span>';
    this[9] = '<span class=\"quiz_answer_class\">Su YODACIÓN en tyr > monoyodotironina (T1) diyodotirosina (T2) quines se ACOPLAN > T4 T3   </span>';
    this[10] = '<span class=\"quiz_answer_class\">Incluye a:  99 &#37; unida a prot como globulina tiroligante “TBG” prealb alb su valor se altera por el valor de esas prot > inútil para dx. 1 &#37; en forma libre </span>';
    this[11] = '<span class=\"quiz_answer_class\">Se transforma a T3L quienes es mas activa   </span>';
    this[12] = '<span class=\"quiz_answer_class\">En all cell regula trancripcion de genes de metabolismos de lip CHOs Kreps</span>';
    this[13] = '<span class=\"quiz_answer_class\">Incrementa hiponatremia </span>';
    this[14] = '<span class=\"quiz_answer_class\">aumenta hipoglicemia p arterial alerta baja inflamación y ac inmune. Pituitaira  libera hr adrenocorticotropina ACTH  quien estimula su prod </span>';
    this[15] = '<span class=\"quiz_answer_class\">Reabsorber agua de orina Regula presión</span>';
    this[16] = '<span class=\"quiz_answer_class\">promueve el crecimiento (enanismo gigantismo)</span>';
    this[17] = '<span class=\"quiz_answer_class\">Favorece contracion uterina durante parto y activa lactancia</span>';
    this[18] = '<span class=\"quiz_answer_class\">Forma activa Semivida de 5 min 6 h estabilidad afuera Conversión de 25 hidroxicolicalciferol a  1-25-dihidroxicolicalciferol (Calcitriol o vitamina D activa) Reabsorcion de CaP</span>';
    this[19] = '<span class=\"quiz_answer_class\">Precursor de calcitonina</span>';
    this[20] = '<span class=\"quiz_answer_class\">Hidroliza el angiotensinógeno a angiotensina I, en pulmon, la enzima convertidora de angiotensina (ECA) lo tranfroma a  angiotensina II >   secresion de aldosterona</span>';

}





