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



$(document).ready(function ()
{
	const questionIndex = 17;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	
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
function InitQuestion18()
{
    const type = QMAKE_BOOLEAN;
    const questionIndex = 17;
    var choice, valuation, noChoice = false;;
    var weight = DecodeNumber('tu8/WVUQcG4=', 682, 0, 99999);
    var numOfAnswers = 2;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('tu8/WVUQcG4=', 682, -1000, 1000),DecodeDecimal('KYGGS/JJRSM=', 682, -1000, 1000),DecodeDecimal('KYGGS/JJRSM=', 682, -1000, 1000));
    question.num = 18;
    question.answers.length = 0;
    question.shortTextQuestion = "Diga si lo siguiente es verdader o o falso";
    choice = GetBooleanChoice(questionIndex,0);
    noChoice = noChoice || !IsBooleanChoiceSelected(questionIndex, 0);
    valuation = DecodeNumber('tu8/WVUQcG4=', 682, -1, 1);
    if (valuation === -2) PrintWrongKeyword(questionIndex);
    var answer0 = new Answer(choice, valuation, 1, 0, '');
    answer0.shortTextAnswer = "los marcadores tumorales No son diagnostico de cáncer pues no son organoespecificos y se elevan en otras enf no cancerosas. un aumento de marcador indica Metástasis  y/o mal respuesta al tratamiento  ";
    question.answers.push(answer0);
    choice = GetBooleanChoice(questionIndex,1);
    noChoice = noChoice || !IsBooleanChoiceSelected(questionIndex, 1);
    valuation = DecodeNumber('gdEIwPcfkIY=', 684, -1, 1);
    if (valuation === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer(choice, valuation, 1, 0, '');
    answer1.shortTextAnswer = "Hipotálamo produce Hormona liberadora de gonadotropinas (LHRH o GnRH) quien estimula pituitaria quien secreta FSH/LH";
    question.answers.push(answer1);
    question.noChoice = noChoice;
    return question;

}


/* Code generated function */
function ClearQuestion18()
{
    const questionIndex = 17;
    ClearBooleanChoice(questionIndex,0);
    ClearBooleanChoice(questionIndex,1);

}






