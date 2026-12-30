var allInitQuestionFunctions = new Array (
    InitQuestion1,
    InitQuestion2,
    InitQuestion3,
    InitQuestion4,
    InitQuestion5,
    InitQuestion6,
    InitQuestion7,
    InitQuestion8,
    InitQuestion9,
    InitQuestion10,
    InitQuestion11,
    InitQuestion12,
    InitQuestion13,
    InitQuestion14,
    InitQuestion15,
    InitQuestion16,
    InitQuestion17,
    InitQuestion18,
);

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
function InitQuestion2()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 1;
    var weight = DecodeNumber('ZOWjXZodFCU=', 491, 0, 99999);
    var numOfAnswers = 3;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('ZOWjXZodFCU=', 491, -1000, 1000),DecodeDecimal('Dagk11EGEFQ=', 491, -1000, 1000),DecodeDecimal('Dagk11EGEFQ=', 491, -1000, 1000));
    question.num = 2;
    question.answers.length = 0;
    question.shortTextQuestion = "Rerlacione el nombre de la proteina o vitamina con su abreviacion ";
    question.noChoice = false;
    for (i = 0; i < orderLeft1.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD1", i);
        choice[1] = GetSelextedItemRight("idDD1", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft1.length; j++)
        {
            if (listLeft1[j] === choice[0])
            {
                valuation.push(listRight1[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}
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
function InitQuestion9()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 8;
    var weight = DecodeNumber('kSLK9zjKw84=', 216, 0, 99999);
    var numOfAnswers = 2;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('kSLK9zjKw84=', 216, -1000, 1000),DecodeDecimal('6c/X8DAfseA=', 216, -1000, 1000),DecodeDecimal('6c/X8DAfseA=', 216, -1000, 1000));
    question.answers.length = 0;
    question.num = 9;
    question.isSingleAns = false;
    question.shortTextQuestion = "Seleccione lo que corresponda a hipotiroidismo ";
    question.timeToAnswer = 0;
    question.noChoice = true;
    var valuation1 = DecodeNumber('H/FGDD/jY8I=', 577, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var choice1 = GetMultipleAnswerChoice(questionIndex, 0);
    if (choice1 === 1) question.noChoice = false;
    var answer1 = new Answer(choice1, valuation1, 1, 0, '');
    answer1.shortTextAnswer = "Elc";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('l5PMlv54E1U=', 579, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var choice2 = GetMultipleAnswerChoice(questionIndex, 1);
    if (choice2 === 1) question.noChoice = false;
    var answer2 = new Answer(choice2, valuation2, 1, 0, '');
    answer2.shortTextAnswer = "tiroides poco activa  > menos:  metabolismo     presión arterial  tem    mas cansancio  estreñi peso";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    return question;

}
/* Code generated function */
function InitQuestion10()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 9;
    var weight = DecodeNumber('iiHDZA6IrLg=', 693, 0, 99999);
    var numOfAnswers = 2;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('iiHDZA6IrLg=', 693, -1000, 1000),DecodeDecimal('sn6OEOiRGqM=', 693, -1000, 1000),DecodeDecimal('sn6OEOiRGqM=', 693, -1000, 1000));
    question.answers.length = 0;
    question.num = 10;
    question.isSingleAns = false;
    question.shortTextQuestion = "Seleccione lo que corresponda a hipertiroidismo";
    question.timeToAnswer = 0;
    question.noChoice = true;
    var valuation1 = DecodeNumber('iiHDZA6IrLg=', 695, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var choice1 = GetMultipleAnswerChoice(questionIndex, 0);
    if (choice1 === 1) question.noChoice = false;
    var answer1 = new Answer(choice1, valuation1, 1, 0, '');
    answer1.shortTextAnswer = "tiroides poco activa > menos:  metabolismo     presión arterial  tem    mas cansancio  estreñi peso";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('98rtisjJzVg=', 697, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var choice2 = GetMultipleAnswerChoice(questionIndex, 1);
    if (choice2 === 1) question.noChoice = false;
    var answer2 = new Answer(choice2, valuation2, 1, 0, '');
    answer2.shortTextAnswer = "elc";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    return question;

}
/* Code generated function */
function InitQuestion11()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 10;
    var weight = DecodeNumber('p7lOdgIBRL8=', 898, 0, 99999);
    var numOfAnswers = 8;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('p7lOdgIBRL8=', 898, -1000, 1000),DecodeDecimal('sX7xQRKfMOM=', 898, -1000, 1000),DecodeDecimal('sX7xQRKfMOM=', 898, -1000, 1000));
    question.answers.length = 0;
    question.num = 11;
    question.isSingleAns = false;
    question.shortTextQuestion = "Seleccione lo que corresponda a hipotiroidismo primario";
    question.timeToAnswer = 0;
    question.noChoice = true;
    var valuation1 = DecodeNumber('p7lOdgIBRL8=', 900, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var choice1 = GetMultipleAnswerChoice(questionIndex, 0);
    if (choice1 === 1) question.noChoice = false;
    var answer1 = new Answer(choice1, valuation1, 1, 0, '');
    answer1.shortTextAnswer = "Adenoma en hipotalamo- pituitaria ";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('kauArGTOo28=', 902, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var choice2 = GetMultipleAnswerChoice(questionIndex, 1);
    if (choice2 === 1) question.noChoice = false;
    var answer2 = new Answer(choice2, valuation2, 1, 0, '');
    answer2.shortTextAnswer = "Tiroditis de Hashimoto  (Ac vs Gl)";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('G5KZMLY8THk=', 904, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var choice3 = GetMultipleAnswerChoice(questionIndex, 2);
    if (choice3 === 1) question.noChoice = false;
    var answer3 = new Answer(choice3, valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Baja dieta en yodo ";
    answer3.shortTextRemark = "";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('QX96Gn5ET4I=', 906, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var choice4 = GetMultipleAnswerChoice(questionIndex, 3);
    if (choice4 === 1) question.noChoice = false;
    var answer4 = new Answer(choice4, valuation4, 1, 0, '');
    answer4.shortTextAnswer = "hipotiroidismo sublicnico (formas libres normales alta TSH)";
    answer4.shortTextRemark = "";
    question.answers.push(answer4);
    var valuation5 = DecodeNumber('90Jg9CURlX8=', 908, -1, 1);
    if (valuation5 === -2) PrintWrongKeyword(questionIndex);
    var choice5 = GetMultipleAnswerChoice(questionIndex, 4);
    if (choice5 === 1) question.noChoice = false;
    var answer5 = new Answer(choice5, valuation5, 1, 0, '');
    answer5.shortTextAnswer = "Daño en tiroides";
    answer5.shortTextRemark = "";
    question.answers.push(answer5);
    var valuation6 = DecodeNumber('FMErN/MgvTI=', 910, -1, 1);
    if (valuation6 === -2) PrintWrongKeyword(questionIndex);
    var choice6 = GetMultipleAnswerChoice(questionIndex, 5);
    if (choice6 === 1) question.noChoice = false;
    var answer6 = new Answer(choice6, valuation6, 1, 0, '');
    answer6.shortTextAnswer = "baja T4L T3L >aumenta TSH";
    answer6.shortTextRemark = "";
    question.answers.push(answer6);
    var valuation7 = DecodeNumber('FMErN/MgvTI=', 912, -1, 1);
    if (valuation7 === -2) PrintWrongKeyword(questionIndex);
    var choice7 = GetMultipleAnswerChoice(questionIndex, 6);
    if (choice7 === 1) question.noChoice = false;
    var answer7 = new Answer(choice7, valuation7, 1, 0, '');
    answer7.shortTextAnswer = "baja TSH o normal > baja T4LT3L";
    answer7.shortTextRemark = "";
    question.answers.push(answer7);
    var valuation8 = DecodeNumber('q6+5BP7AEXQ=', 914, -1, 1);
    if (valuation8 === -2) PrintWrongKeyword(questionIndex);
    var choice8 = GetMultipleAnswerChoice(questionIndex, 7);
    if (choice8 === 1) question.noChoice = false;
    var answer8 = new Answer(choice8, valuation8, 1, 0, '');
    answer8.shortTextAnswer = "Extracción de Gl, yodo radiactivo";
    answer8.shortTextRemark = "";
    question.answers.push(answer8);
    return question;

}
/* Code generated function */
function InitQuestion12()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 11;
    var weight = DecodeNumber('fBdQScacln8=', 299, 0, 99999);
    var numOfAnswers = 8;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('fBdQScacln8=', 299, -1000, 1000),DecodeDecimal('o4Wi0SZnsVA=', 299, -1000, 1000),DecodeDecimal('o4Wi0SZnsVA=', 299, -1000, 1000));
    question.answers.length = 0;
    question.num = 12;
    question.isSingleAns = false;
    question.shortTextQuestion = "Seleccione lo que corresponda a hipotiroidismo secundario";
    question.timeToAnswer = 0;
    question.noChoice = true;
    var valuation1 = DecodeNumber('yP1dbd+Ki2A=', 301, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var choice1 = GetMultipleAnswerChoice(questionIndex, 0);
    if (choice1 === 1) question.noChoice = false;
    var answer1 = new Answer(choice1, valuation1, 1, 0, '');
    answer1.shortTextAnswer = "baja TSH o normal > baja T4LT3L";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('yP1dbd+Ki2A=', 303, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var choice2 = GetMultipleAnswerChoice(questionIndex, 1);
    if (choice2 === 1) question.noChoice = false;
    var answer2 = new Answer(choice2, valuation2, 1, 0, '');
    answer2.shortTextAnswer = "baja T4L T3L >aumenta TSH";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('rmI5D39c6Fw=', 305, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var choice3 = GetMultipleAnswerChoice(questionIndex, 2);
    if (choice3 === 1) question.noChoice = false;
    var answer3 = new Answer(choice3, valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Daño en tiroides";
    answer3.shortTextRemark = "";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('9LBe+7PbA2g=', 307, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var choice4 = GetMultipleAnswerChoice(questionIndex, 3);
    if (choice4 === 1) question.noChoice = false;
    var answer4 = new Answer(choice4, valuation4, 1, 0, '');
    answer4.shortTextAnswer = "Adenoma en hipotalamo- pituitaria ";
    answer4.shortTextRemark = "";
    question.answers.push(answer4);
    var valuation5 = DecodeNumber('9LBe+7PbA2g=', 309, -1, 1);
    if (valuation5 === -2) PrintWrongKeyword(questionIndex);
    var choice5 = GetMultipleAnswerChoice(questionIndex, 4);
    if (choice5 === 1) question.noChoice = false;
    var answer5 = new Answer(choice5, valuation5, 1, 0, '');
    answer5.shortTextAnswer = "Tiroditis de Hashimoto  (Ac vs Gl)";
    answer5.shortTextRemark = "";
    question.answers.push(answer5);
    var valuation6 = DecodeNumber('zJpr9oDMlwM=', 311, -1, 1);
    if (valuation6 === -2) PrintWrongKeyword(questionIndex);
    var choice6 = GetMultipleAnswerChoice(questionIndex, 5);
    if (choice6 === 1) question.noChoice = false;
    var answer6 = new Answer(choice6, valuation6, 1, 0, '');
    answer6.shortTextAnswer = "hipotiroidismo sublicnico (formas libres normales alta TSH)";
    answer6.shortTextRemark = "";
    question.answers.push(answer6);
    var valuation7 = DecodeNumber('qxX+t4+/YX8=', 313, -1, 1);
    if (valuation7 === -2) PrintWrongKeyword(questionIndex);
    var choice7 = GetMultipleAnswerChoice(questionIndex, 6);
    if (choice7 === 1) question.noChoice = false;
    var answer7 = new Answer(choice7, valuation7, 1, 0, '');
    answer7.shortTextAnswer = "Extracción de Gl, yodo radiactivo";
    answer7.shortTextRemark = "";
    question.answers.push(answer7);
    var valuation8 = DecodeNumber('wdPMl7n8Quw=', 315, -1, 1);
    if (valuation8 === -2) PrintWrongKeyword(questionIndex);
    var choice8 = GetMultipleAnswerChoice(questionIndex, 7);
    if (choice8 === 1) question.noChoice = false;
    var answer8 = new Answer(choice8, valuation8, 1, 0, '');
    answer8.shortTextAnswer = "Baja dieta en yodo ";
    answer8.shortTextRemark = "";
    question.answers.push(answer8);
    return question;

}
/* Code generated function */
function InitQuestion13()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 12;
    var weight = DecodeNumber('OnMOeYOdnv4=', 1026, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('OnMOeYOdnv4=', 1026, -1000, 1000),DecodeDecimal('Bw+CCdB1oqY=', 1026, -1000, 1000),DecodeDecimal('Bw+CCdB1oqY=', 1026, -1000, 1000));
    question.answers.length = 0;
    question.num = 13;
    question.isSingleAns = false;
    question.shortTextQuestion = "Relacione lo que corresponda a hipertiroidismo primario";
    question.timeToAnswer = 0;
    question.noChoice = true;
    var valuation1 = DecodeNumber('4ZUrAezzKO4=', 1028, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var choice1 = GetMultipleAnswerChoice(questionIndex, 0);
    if (choice1 === 1) question.noChoice = false;
    var answer1 = new Answer(choice1, valuation1, 1, 0, '');
    answer1.shortTextAnswer = "aumenta T4LT3L>  baja TSH";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('ReWeJKl5qFc=', 1030, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var choice2 = GetMultipleAnswerChoice(questionIndex, 1);
    if (choice2 === 1) question.noChoice = false;
    var answer2 = new Answer(choice2, valuation2, 1, 0, '');
    answer2.shortTextAnswer = "bocio  multinonodular y Adenoma toxico el receptor de TSH se autoestimula ";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('ReWeJKl5qFc=', 1032, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var choice3 = GetMultipleAnswerChoice(questionIndex, 2);
    if (choice3 === 1) question.noChoice = false;
    var answer3 = new Answer(choice3, valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Adenoma en hipotalamo- pituitaria ";
    answer3.shortTextRemark = "";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('X8mb2djjOi4=', 1034, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var choice4 = GetMultipleAnswerChoice(questionIndex, 3);
    if (choice4 === 1) question.noChoice = false;
    var answer4 = new Answer(choice4, valuation4, 1, 0, '');
    answer4.shortTextAnswer = "Enf de Graves-Basedow Ac estimula recepor de TSH";
    answer4.shortTextRemark = "";
    question.answers.push(answer4);
    var valuation5 = DecodeNumber('bMOdORL6z44=', 1036, -1, 1);
    if (valuation5 === -2) PrintWrongKeyword(questionIndex);
    var choice5 = GetMultipleAnswerChoice(questionIndex, 4);
    if (choice5 === 1) question.noChoice = false;
    var answer5 = new Answer(choice5, valuation5, 1, 0, '');
    answer5.shortTextAnswer = "hipertiroidismo sublicnico (formas libres normales baja TSH)";
    answer5.shortTextRemark = "";
    question.answers.push(answer5);
    var valuation6 = DecodeNumber('bMOdORL6z44=', 1038, -1, 1);
    if (valuation6 === -2) PrintWrongKeyword(questionIndex);
    var choice6 = GetMultipleAnswerChoice(questionIndex, 5);
    if (choice6 === 1) question.noChoice = false;
    var answer6 = new Answer(choice6, valuation6, 1, 0, '');
    answer6.shortTextAnswer = "aumenta TSH o normal >  aumenta T4LT3L";
    answer6.shortTextRemark = "";
    question.answers.push(answer6);
    var valuation7 = DecodeNumber('Zp0X/WbAU5Q=', 1040, -1, 1);
    if (valuation7 === -2) PrintWrongKeyword(questionIndex);
    var choice7 = GetMultipleAnswerChoice(questionIndex, 6);
    if (choice7 === 1) question.noChoice = false;
    var answer7 = new Answer(choice7, valuation7, 1, 0, '');
    answer7.shortTextAnswer = "Daño en tiroides";
    answer7.shortTextRemark = "";
    question.answers.push(answer7);
    return question;

}
/* Code generated function */
function InitQuestion14()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 13;
    var weight = DecodeNumber('mRW3FPtQ49A=', 1068, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('mRW3FPtQ49A=', 1068, -1000, 1000),DecodeDecimal('z/TbsW+ewRw=', 1068, -1000, 1000),DecodeDecimal('z/TbsW+ewRw=', 1068, -1000, 1000));
    question.answers.length = 0;
    question.num = 14;
    question.isSingleAns = false;
    question.shortTextQuestion = "Relacione lo que corresponda a hipertiroidismo secundario";
    question.timeToAnswer = 0;
    question.noChoice = true;
    var valuation1 = DecodeNumber('mRW3FPtQ49A=', 1070, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var choice1 = GetMultipleAnswerChoice(questionIndex, 0);
    if (choice1 === 1) question.noChoice = false;
    var answer1 = new Answer(choice1, valuation1, 1, 0, '');
    answer1.shortTextAnswer = "bocio  multinonodular y Adenoma toxico el receptor de TSH se autoestimula ";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('f1z8MsS6OUk=', 1072, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var choice2 = GetMultipleAnswerChoice(questionIndex, 1);
    if (choice2 === 1) question.noChoice = false;
    var answer2 = new Answer(choice2, valuation2, 1, 0, '');
    answer2.shortTextAnswer = "aumenta TSH o normal >  aumenta T4LT3L";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('f1z8MsS6OUk=', 1074, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var choice3 = GetMultipleAnswerChoice(questionIndex, 2);
    if (choice3 === 1) question.noChoice = false;
    var answer3 = new Answer(choice3, valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Enf de Graves-Basedow Ac estimula recepor de TSH";
    answer3.shortTextRemark = "";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('l1LyvqY/z3w=', 1076, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var choice4 = GetMultipleAnswerChoice(questionIndex, 3);
    if (choice4 === 1) question.noChoice = false;
    var answer4 = new Answer(choice4, valuation4, 1, 0, '');
    answer4.shortTextAnswer = "aumenta T4LT3L>  baja TSH";
    answer4.shortTextRemark = "";
    question.answers.push(answer4);
    var valuation5 = DecodeNumber('Y2uCEpYoNqg=', 1078, -1, 1);
    if (valuation5 === -2) PrintWrongKeyword(questionIndex);
    var choice5 = GetMultipleAnswerChoice(questionIndex, 4);
    if (choice5 === 1) question.noChoice = false;
    var answer5 = new Answer(choice5, valuation5, 1, 0, '');
    answer5.shortTextAnswer = "Daño en tiroides";
    answer5.shortTextRemark = "";
    question.answers.push(answer5);
    var valuation6 = DecodeNumber('82awlx87/Wo=', 1080, -1, 1);
    if (valuation6 === -2) PrintWrongKeyword(questionIndex);
    var choice6 = GetMultipleAnswerChoice(questionIndex, 5);
    if (choice6 === 1) question.noChoice = false;
    var answer6 = new Answer(choice6, valuation6, 1, 0, '');
    answer6.shortTextAnswer = "Adenoma en hipotalamo- pituitaria ";
    answer6.shortTextRemark = "";
    question.answers.push(answer6);
    var valuation7 = DecodeNumber('82awlx87/Wo=', 1082, -1, 1);
    if (valuation7 === -2) PrintWrongKeyword(questionIndex);
    var choice7 = GetMultipleAnswerChoice(questionIndex, 6);
    if (choice7 === 1) question.noChoice = false;
    var answer7 = new Answer(choice7, valuation7, 1, 0, '');
    answer7.shortTextAnswer = "hipertiroidismo sublicnico (formas libres normales baja TSH)";
    answer7.shortTextRemark = "";
    question.answers.push(answer7);
    return question;

}
/* Code generated function */
function InitQuestion15()
{
    const type = QMAKE_MATCHING;
    const questionIndex = 14;
    var weight = DecodeNumber('7rQCfxGYDuc=', 990, 0, 99999);
    var numOfAnswers = 6;
    var i, j;
    var answer;
    var choice, valuation;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('7rQCfxGYDuc=', 990, -1000, 1000),DecodeDecimal('P0en6xxQvmI=', 990, -1000, 1000),DecodeDecimal('P0en6xxQvmI=', 990, -1000, 1000));
    question.num = 15;
    question.answers.length = 0;
    question.shortTextQuestion = "Relacione las hormonas vitaminas prot con su causa de valor bajo";
    question.noChoice = false;
    for (i = 0; i < orderLeft14.length; i++)
    {
        choice = new Array(2);;
        choice[0] = GetSelectedItemLeft("idDD14", i);
        choice[1] = GetSelextedItemRight("idDD14", i);
        if (choice[1]==='') question.noChoice=true;
        valuation = new Array();
        for (j = 0; j < listLeft14.length; j++)
        {
            if (listLeft14[j] === choice[0])
            {
                valuation.push(listRight14[j]);
            }
        }
        answer = new Answer(choice, valuation, 1, 0, '');
        question.answers.push(answer);
    }
    return question;

}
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
