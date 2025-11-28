import { QuizQuestion } from "../types";

export const fetchQuizQuestions = async (): Promise<QuizQuestion[]> => {
  // Simula um pequeno delay para a UI não piscar muito rápido, mas não usa API externa
  await new Promise(resolve => setTimeout(resolve, 600));

  return [
    {
      question: "O que define a categoria de um 'CubeSat' padrão de 1U?",
      options: [
        "Um cubo de 10x10x10 cm com massa de até 1.33 kg",
        "Um cubo de 20x20x20 cm com massa de até 5 kg",
        "Uma esfera de 10cm de diâmetro",
        "Um satélite geoestacionário de pequeno porte"
      ],
      correctAnswer: "Um cubo de 10x10x10 cm com massa de até 1.33 kg",
      explanation: "O padrão CubeSat foi criado em 1999 e define 1U como um volume de 1 litro (10x10x10 cm) padrão."
    },
    {
      question: "Qual camada da atmosfera é mais comumente utilizada para satélites de Órbita Terrestre Baixa (LEO)?",
      options: [
        "Troposfera",
        "Termosfera",
        "Estratosfera",
        "Mesosfera"
      ],
      correctAnswer: "Termosfera",
      explanation: "A maioria dos satélites LEO (entre 160km e 2000km) orbita na região da termosfera."
    },
    {
      question: "O que é o 'Efeito Kessler'?",
      options: [
        "Um aumento súbito na radiação solar",
        "Uma falha crítica nos sistemas de comunicação",
        "Uma reação em cadeia de colisões de detritos espaciais",
        "O ganho de velocidade ao orbitar planetas"
      ],
      correctAnswer: "Uma reação em cadeia de colisões de detritos espaciais",
      explanation: "Teorizado por Donald Kessler, descreve um cenário onde colisões em órbita geram detritos que causam mais colisões, inutilizando a órbita."
    },
    {
      question: "Qual subsistema é responsável por controlar a orientação do satélite?",
      options: [
        "EPS (Electrical Power System)",
        "ADCS (Attitude Determination and Control System)",
        "OBC (On-Board Computer)",
        "TTC (Telemetry, Tracking and Command)"
      ],
      correctAnswer: "ADCS (Attitude Determination and Control System)",
      explanation: "O ADCS utiliza sensores (como magnetômetros) e atuadores (como magnetorquers) para estabilizar o satélite."
    },
    {
      question: "O que significa 'Apogeu' em uma órbita elíptica?",
      options: [
        "O ponto mais próximo da Terra",
        "O ponto mais distante da Terra",
        "O ponto de maior velocidade",
        "O centro da elipse"
      ],
      correctAnswer: "O ponto mais distante da Terra",
      explanation: "No apogeu, o satélite está o mais longe possível do corpo que orbita e sua velocidade é a mínima da trajetória."
    },
    {
        question: "Qual a principal vantagem do uso de componentes COTS (Commercial Off-The-Shelf) em Nanosatélites?",
        options: [
            "São blindados contra radiação pesada",
            "Redução drástica de custos e tempo de desenvolvimento",
            "Garantia vitalícia de funcionamento",
            "Não requerem energia elétrica"
        ],
        correctAnswer: "Redução drástica de custos e tempo de desenvolvimento",
        explanation: "Componentes de prateleira permitem que universidades e pequenas empresas construam satélites sem fabricar peças exclusivas caríssimas."
    }
  ];
};