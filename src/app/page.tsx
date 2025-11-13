"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Heart, BookOpen, Video, Activity, ArrowRight, Sparkles, Check, Lock, Calendar } from "lucide-react";

// Dados dos temas semanais com 7 dias e orações maiores
const themes = [
  {
    id: 1,
    name: "Ansiedade",
    color: "from-blue-100 to-cyan-100",
    icon: "🌊",
    days: [
      {
        day: 1,
        prayer: "Senhor, acalma meu coração agitado e inquieto. Que Sua paz, que excede todo entendimento, guarde minha mente e meu coração hoje. Liberta-me das preocupações que roubam minha tranquilidade e me impedem de viver plenamente. Ensina-me a confiar em Ti em cada momento de incerteza, sabendo que Tu tens o controle de todas as coisas. Que eu possa descansar na certeza de que Tu cuidas de mim com amor infinito e que nada escapa ao Teu conhecimento. Ajuda-me a entregar cada ansiedade, cada medo, cada preocupação aos Teus pés, e a receber em troca a Tua paz que sustenta e fortalece.",
        verse: "\"Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus. E a paz de Deus, que excede todo o entendimento, guardará o coração e a mente de vocês em Cristo Jesus.\" - Filipenses 4:6-7",
        activity: "Pratique 15 minutos de respiração profunda e consciente. Inspire contando até 4, segure por 4, expire por 6. Escreva em um papel 5 preocupações específicas que estão te causando ansiedade e, uma por uma, entregue-as a Deus em oração. Depois, rasgue o papel simbolizando a entrega completa.",
        conclusion: "Você deu um passo corajoso e importante hoje ao reconhecer sua ansiedade e escolher entregá-la a Deus. Esse ato de fé não é fraqueza, mas força verdadeira. Amanhã, vamos aprofundar ainda mais essa jornada de paz e confiança. Descanse esta noite sabendo que Ele cuida de você com amor perfeito e que você não precisa carregar esse peso sozinho."
      },
      {
        day: 2,
        prayer: "Pai celestial, quando as tempestades da vida me assustarem e os ventos da incerteza soprarem forte, lembra-me de que Tu és maior que qualquer circunstância que eu possa enfrentar. Ensina-me a confiar plenamente em Ti, não apenas com palavras, mas com todo o meu ser. Que eu possa olhar para as ondas que me cercam e ainda assim manter meus olhos fixos em Ti, sabendo que Tu caminhas sobre as águas e me chamas para fazer o mesmo. Fortalece minha fé quando ela vacilar, e ajuda-me a lembrar de todas as vezes que Tu já me sustentou no passado. Que cada respiração seja um ato de confiança em Tua bondade e fidelidade.",
        verse: "\"Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.\" - 1 Pedro 5:7",
        activity: "Crie um 'Diário de Gratidão e Confiança'. Escreva 5 situações difíceis do passado onde Deus te sustentou. Depois, escreva suas preocupações atuais ao lado de cada vitória passada, lembrando que o mesmo Deus que te ajudou antes está com você agora. Faça uma caminhada de 20 minutos ao ar livre, observando a natureza e refletindo sobre o cuidado de Deus com cada detalhe da criação.",
        conclusion: "Sua coragem em enfrentar a ansiedade está crescendo a cada dia. Você está aprendendo que confiar não significa ausência de medo, mas escolher a fé mesmo quando o medo está presente. Continue nessa jornada de confiança. Você não está sozinho - Deus caminha ao seu lado, segurando sua mão."
      },
      {
        day: 3,
        prayer: "Deus de paz, hoje eu escolho descansar em Ti. Reconheço que minha mente muitas vezes cria cenários que nunca acontecerão, e que meu coração se preocupa com amanhãs que ainda não existem. Ensina-me a viver o presente, este momento que é o único que realmente tenho. Ajuda-me a soltar o controle que tanto tento manter e a confiar que Tu estás no comando. Que eu possa experimentar a liberdade que vem de entregar tudo nas Tuas mãos. Renova minha mente com Tua verdade, substituindo pensamentos ansiosos por pensamentos de paz, esperança e confiança. Que Tua presença seja meu refúgio seguro em meio ao caos.",
        verse: "\"Você guardará em perfeita paz aquele cujo propósito está firme, porque em ti confia.\" - Isaías 26:3",
        activity: "Pratique o exercício '5-4-3-2-1' para ansiedade: Identifique 5 coisas que você pode ver, 4 que pode tocar, 3 que pode ouvir, 2 que pode cheirar, 1 que pode saborear. Isso te traz ao momento presente. Depois, escreva uma carta para Deus contando tudo que te preocupa, sem filtros. Seja completamente honesto sobre seus medos.",
        conclusion: "Você está aprendendo a arte de viver no presente, e isso é transformador. Cada dia que você escolhe a paz sobre a preocupação, você está treinando seu coração para confiar mais. Continue praticando. A paz não é ausência de problemas, mas a presença de Deus em meio a eles."
      },
      {
        day: 4,
        prayer: "Senhor Jesus, Tu disseste 'Venham a mim todos os que estão cansados e sobrecarregados, e eu lhes darei descanso'. Hoje eu venho a Ti, cansado de lutar contra a ansiedade, sobrecarregado com preocupações que parecem não ter fim. Recebo Teu convite para descansar, para soltar o fardo que tenho carregado. Ensina-me a trocar meu jugo pesado pelo Teu jugo suave e leve. Que eu possa experimentar o descanso verdadeiro que só Tu podes dar - não apenas descanso físico, mas descanso da alma, paz interior que permanece mesmo quando as circunstâncias externas são desafiadoras. Restaura minha alma, renova minhas forças.",
        verse: "\"Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso. Tomem sobre vocês o meu jugo e aprendam de mim, pois sou manso e humilde de coração, e vocês encontrarão descanso para as suas almas.\" - Mateus 11:28-29",
        activity: "Tire 30 minutos para um 'Sabbath pessoal'. Desligue todas as notificações, afaste-se das telas. Sente-se em um lugar confortável e simplesmente esteja na presença de Deus. Não precisa fazer nada, apenas descansar. Ouça uma música instrumental suave. Permita-se não produzir, não resolver, apenas ser.",
        conclusion: "Você está descobrindo que descanso verdadeiro não é luxo, mas necessidade. Deus não te criou para viver em constante estado de alerta e preocupação. Ele te convida para o descanso. Continue aceitando esse convite diariamente. Você merece paz."
      },
      {
        day: 5,
        prayer: "Pai amoroso, hoje eu declaro que Tu és maior que minha ansiedade. Tu és maior que meus medos, maior que minhas preocupações, maior que qualquer situação que eu enfrente. Ajuda-me a ter perspectiva correta - a ver meus problemas à luz da Tua grandeza, não ver Tua grandeza à luz dos meus problemas. Que eu possa lembrar que o mesmo poder que ressuscitou Jesus dentre os mortos está disponível para mim hoje. Fortalece-me com Teu poder, não para que eu não tenha desafios, mas para que eu possa enfrentá-los com coragem e fé. Que minha confiança em Ti cresça mais forte que minha ansiedade.",
        verse: "\"Pois Deus não nos deu espírito de covardia, mas de poder, de amor e de equilíbrio.\" - 2 Timóteo 1:7",
        activity: "Crie uma 'Declaração de Verdade' personalizada. Escreva 10 verdades sobre quem Deus é e quem você é Nele. Exemplos: 'Deus é meu refúgio', 'Eu sou amado', 'Deus tem o controle', 'Eu sou mais forte do que penso'. Leia em voz alta pela manhã e à noite. Cole em lugares visíveis da sua casa.",
        conclusion: "Você está se fortalecendo espiritualmente. Cada declaração de fé é uma vitória sobre a ansiedade. Continue proclamando a verdade sobre sua vida. Sua mente está sendo renovada, e isso mudará tudo. Você é mais forte do que imagina."
      },
      {
        day: 6,
        prayer: "Espírito Santo, consolador e guia, vem habitar em mim de forma plena. Que Tua presença seja tão real em minha vida que a ansiedade não encontre espaço para permanecer. Ensina-me a reconhecer Tua voz em meio ao barulho dos meus pensamentos ansiosos. Ajuda-me a discernir entre preocupações legítimas que requerem ação e preocupações infundadas que devo entregar a Ti. Dá-me sabedoria para saber quando agir e quando descansar. Que Teu fruto de paz, paciência e autocontrole seja cada vez mais evidente em minha vida. Transforma-me de dentro para fora, renovando minha mente e acalmando meu coração.",
        verse: "\"Mas o fruto do Espírito é amor, alegria, paz, paciência, amabilidade, bondade, fidelidade, mansidão e domínio próprio.\" - Gálatas 5:22-23",
        activity: "Pratique 'Oração Contemplativa'. Escolha uma palavra que representa paz para você (ex: 'Shalom', 'Paz', 'Descanso'). Sente-se em silêncio por 15 minutos, repetindo suavemente essa palavra sempre que pensamentos ansiosos surgirem. Não lute contra os pensamentos, apenas retorne gentilmente à sua palavra de paz.",
        conclusion: "Você está aprendendo a cultivar paz interior através da presença do Espírito Santo. Essa é uma habilidade que se desenvolve com prática. Continue criando espaços de silêncio e comunhão. A paz que você busca já está dentro de você, plantada pelo próprio Deus."
      },
      {
        day: 7,
        prayer: "Deus eterno, ao completar esta semana de jornada contra a ansiedade, eu Te agradeço por cada passo, cada aprendizado, cada momento de paz conquistado. Reconheço que a jornada continua, mas agora eu tenho ferramentas, tenho fé fortalecida, tenho experiências de Tua fidelidade. Que tudo que aprendi esta semana não seja esquecido, mas se torne parte de quem eu sou. Que eu continue praticando a entrega diária, a confiança constante, o descanso intencional. Quando a ansiedade tentar voltar, que eu me lembre de que já venci antes e posso vencer novamente, não na minha força, mas na Tua. Obrigado por me ensinar que paz não é ausência de tempestades, mas Tua presença em meio a elas. Continua Tua obra em mim.",
        verse: "\"Deixo-lhes a paz; a minha paz lhes dou. Não a dou como o mundo a dá. Não se perturbe o seu coração, nem tenham medo.\" - João 14:27",
        activity: "Faça uma 'Cerimônia de Celebração'. Revise todas as anotações da semana. Escreva uma carta para você mesmo, resumindo o que aprendeu e como cresceu. Liste 3 práticas que você vai continuar fazendo. Celebre suas vitórias, por menores que pareçam. Compartilhe com alguém de confiança uma coisa que Deus te ensinou esta semana.",
        conclusion: "Parabéns por completar esta jornada de 7 dias! Você mostrou coragem, perseverança e fé. A ansiedade pode não ter desaparecido completamente, mas agora você tem ferramentas e, mais importante, tem experiência da fidelidade de Deus. Continue praticando o que aprendeu. Você não está mais onde estava há 7 dias - você cresceu, se fortaleceu, e isso é motivo de celebração. Que a paz de Deus continue guardando seu coração e sua mente. Você é vitorioso!"
      }
    ]
  },
  {
    id: 2,
    name: "Depressão",
    color: "from-purple-100 to-pink-100",
    icon: "🌅",
    days: [
      {
        day: 1,
        prayer: "Senhor, nos dias escuros quando a luz parece distante, seja Tu minha luz verdadeira. Quando não consigo ver o caminho à frente e tudo parece sem cor e sem sentido, guia-me com Tua mão firme e amorosa. Reconheço que estou lutando, que há dias em que até levantar da cama parece uma montanha impossível de escalar. Mas eu sei que Tu estás aqui, mesmo quando não consigo sentir Tua presença. Renova minhas forças quando elas se esgotam, traz esperança ao meu coração quando a desesperança tenta me consumir. Ajuda-me a dar um passo de cada vez, sabendo que Tu caminhas comigo em cada um deles. Que eu possa encontrar pequenos raios de luz em meio à escuridão.",
        verse: "\"O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.\" - Salmos 34:18",
        activity: "Saia para tomar sol por 20 minutos - a luz solar ajuda na produção de serotonina. Não precisa fazer nada produtivo, apenas estar ao sol. Ouça uma música que costumava te trazer alegria, mesmo que agora não sinta o mesmo. Ligue para alguém que você ama e seja honesto sobre como está se sentindo. Vulnerabilidade é coragem.",
        conclusion: "Você foi incrivelmente corajoso hoje ao buscar luz em meio à escuridão. Reconhecer que precisa de ajuda não é fraqueza - é o primeiro passo para a cura. Cada pequeno passo importa, mesmo quando parece insignificante. Amanhã é um novo dia cheio de possibilidades. Continue caminhando, um passo de cada vez. Você não está sozinho."
      },
      {
        day: 2,
        prayer: "Deus de esperança, quando tudo parece sem sentido e o peso da tristeza parece insuportável, lembra-me de que Tu tens um propósito para minha vida, mesmo quando eu não consigo vê-lo. Restaura minha alegria que foi roubada pela depressão. Renova meu espírito que está cansado de lutar. Ajuda-me a lembrar que sentimentos não são fatos - só porque me sinto sem valor não significa que eu seja sem valor. Tu me criaste com amor, com propósito, com dignidade. Que eu possa começar a ver a mim mesmo através dos Teus olhos, não através da lente distorcida da depressão. Dá-me forças para continuar, mesmo quando não vejo o fim do túnel.",
        verse: "\"Ele cura os de coração quebrantado e cuida das suas feridas.\" - Salmos 147:3",
        activity: "Faça uma lista de 5 coisas boas que aconteceram na sua vida - podem ser grandes ou pequenas, recentes ou antigas. Pratique um hobby que você costumava gostar, mesmo que por apenas 10 minutos. Não espere sentir vontade, apenas faça. Permita-se sentir sem julgamento - chore se precisar, descanse se precisar. Seja gentil consigo mesmo.",
        conclusion: "Você está se permitindo curar, e isso é um ato de coragem imenso. A cura não é linear - haverá dias melhores e dias piores, e tudo bem. Continue sendo gentil consigo mesmo. Você está fazendo o melhor que pode, e isso é suficiente. A cura é uma jornada, não um destino."
      },
      {
        day: 3,
        prayer: "Pai amoroso, hoje eu trago a Ti minha dor, minha tristeza, meu cansaço emocional. Não tenho forças para fingir que está tudo bem. Estou quebrantado, e venho a Ti exatamente como estou. Tu disseste que não desprezas um coração quebrantado e contrito. Então aqui estou eu, com meu coração em pedaços, pedindo que Tu o cure. Ajuda-me a entender que depressão não é falta de fé, mas uma condição que precisa de cuidado, assim como qualquer outra doença. Dá-me coragem para buscar ajuda profissional se necessário. Que eu possa ser paciente comigo mesmo no processo de cura, sabendo que Tu és paciente comigo.",
        verse: "\"Ele dá força ao cansado e aumenta o poder do fraco. Até os jovens se cansam e ficam exaustos, e os moços tropeçam e caem; mas aqueles que esperam no Senhor renovam as suas forças.\" - Isaías 40:29-31",
        activity: "Escreva uma carta para si mesmo com compaixão, como se estivesse escrevendo para um amigo querido que está sofrendo. Use palavras gentis e encorajadoras. Faça algo pequeno que cuide de você - tome um banho relaxante, prepare uma refeição nutritiva, arrume um canto do seu quarto. Pequenos atos de autocuidado importam.",
        conclusion: "Você está aprendendo a ser gentil consigo mesmo, e isso é revolucionário. A voz da depressão é cruel e mentirosa. Continue substituindo essas mentiras com verdade e compaixão. Você merece cuidado, amor e paciência - especialmente de si mesmo. Continue cuidando de você, um dia de cada vez."
      },
      {
        day: 4,
        prayer: "Senhor da vida, quando a depressão sussurra que não vale a pena continuar, que nada vai melhorar, que eu sou um fardo para os outros, ajuda-me a reconhecer essas mentiras pelo que são. Que Tua verdade seja mais alta que essas vozes. Tu dizes que eu sou precioso, que sou amado, que tenho valor imensurável. Que eu possa começar a acreditar nisso, mesmo quando não sinto. Dá-me esperança para o amanhã, mesmo quando hoje é difícil. Ajuda-me a ver que esta fase vai passar, que a dor não é permanente, que dias melhores virão. Que eu possa me agarrar a essa esperança como uma âncora em meio à tempestade.",
        verse: "\"Porque eu bem sei os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.\" - Jeremias 29:11",
        activity: "Crie uma 'Caixa de Esperança'. Coloque nela fotos de momentos felizes, cartas de pessoas que te amam, lembretes de conquistas, versículos que te confortam. Quando a depressão atacar forte, abra essa caixa. Faça uma lista de razões para continuar - podem ser grandes ou pequenas. Releia quando precisar.",
        conclusion: "Você está construindo ferramentas de esperança, e isso é poderoso. Nos dias mais escuros, essas ferramentas serão sua luz. Continue enchendo sua vida de lembretes de que você importa, de que você é amado, de que há razões para continuar. Você está fazendo um trabalho importante. Continue."
      },
      {
        day: 5,
        prayer: "Espírito Santo, consolador dos aflitos, vem me consolar hoje. Envolve-me com Tua presença como um abraço caloroso em um dia frio. Que eu possa sentir que não estou sozinho nessa luta. Ajuda-me a não me isolar, mesmo quando tudo em mim quer se afastar das pessoas. Dá-me coragem para aceitar ajuda, para ser vulnerável, para compartilhar minha dor. Que eu possa encontrar uma comunidade de apoio, pessoas que entendem e não julgam. Cura as feridas emocionais que contribuem para minha depressão. Restaura relacionamentos que foram afetados. Que Tua paz que excede todo entendimento guarde meu coração e minha mente.",
        verse: "\"Bendito seja o Deus e Pai de nosso Senhor Jesus Cristo, Pai das misericórdias e Deus de toda consolação, que nos consola em todas as nossas tribulações.\" - 2 Coríntios 1:3-4",
        activity: "Conecte-se com alguém hoje - uma mensagem, uma ligação, um encontro. Não precisa falar sobre a depressão se não quiser, apenas conecte-se. Considere procurar um grupo de apoio ou um terapeuta. Pratique 'Gratidão Radical' - encontre uma coisa, apenas uma, para agradecer hoje, por menor que seja.",
        conclusion: "Você está aprendendo que força não é fazer tudo sozinho, mas ter coragem de pedir ajuda. Conexão é cura. Continue se permitindo ser visto, ser conhecido, ser amado. Você não é um fardo - você é um ser humano valioso que merece apoio e cuidado."
      },
      {
        day: 6,
        prayer: "Deus restaurador, Tu és especialista em trazer vida onde há morte, esperança onde há desespero, alegria onde há tristeza. Eu creio que Tu podes fazer isso em minha vida também. Mesmo quando não vejo como, eu escolho confiar. Restaura minha capacidade de sentir alegria, de encontrar prazer nas coisas simples, de ter esperança no futuro. Cura as causas profundas da minha depressão - sejam elas traumas passados, desequilíbrios químicos, circunstâncias difíceis ou uma combinação de tudo isso. Que eu possa ser paciente com o processo, sabendo que cura leva tempo. Dá-me perseverança para continuar buscando ajuda e não desistir.",
        verse: "\"Ele transforma o deserto em açudes e a terra ressecada em fontes de água.\" - Salmos 107:35",
        activity: "Faça algo criativo - desenhe, escreva, pinte, dance, cante. Não precisa ser bom, apenas expressivo. A criatividade pode ser terapêutica. Estabeleça uma rotina simples para amanhã - horário para acordar, uma refeição, uma atividade. Estrutura pode ajudar quando tudo parece caótico. Celebre pequenas vitórias - você levantou da cama? Vitória. Tomou banho? Vitória.",
        conclusion: "Você está no processo de restauração, e cada dia é parte dessa jornada. Não compare seu progresso com o de outros. Sua jornada é única. Continue celebrando pequenas vitórias - elas são, na verdade, grandes conquistas. Você está mais forte do que era ontem, e isso é tudo que importa."
      },
      {
        day: 7,
        prayer: "Senhor, ao completar esta semana de jornada através da depressão, eu Te agradeço por me sustentar dia após dia. Reconheço que a luta continua, mas agora eu tenho mais ferramentas, mais esperança, mais consciência de que não estou sozinho. Que tudo que aprendi esta semana se torne parte da minha jornada de cura. Que eu continue sendo gentil comigo mesmo, buscando ajuda quando necessário, conectando-me com outros, e lembrando das verdades sobre quem eu sou em Ti. Quando dias escuros vierem novamente - e eles podem vir - que eu me lembre de que já passei por dias escuros antes e sobrevivi. Que eu tenha esperança de que a luz sempre volta, mesmo quando demora. Obrigado por Tua fidelidade, por Tua paciência, por Teu amor que nunca falha. Continua me curando, me restaurando, me renovando.",
        verse: "\"Pois a sua ira dura apenas um instante, mas o seu favor dura a vida toda; o choro pode persistir uma noite, mas de manhã irrompe a alegria.\" - Salmos 30:5",
        activity: "Revise toda a semana. Releia suas anotações. Escreva uma carta de esperança para seu eu futuro, para ler em dias difíceis. Liste 3 coisas que você vai continuar fazendo para cuidar da sua saúde mental. Compartilhe sua jornada com alguém de confiança - sua história pode ajudar outros. Celebre ter completado esta semana - isso é uma grande conquista.",
        conclusion: "Você completou 7 dias de coragem, vulnerabilidade e crescimento. Isso é extraordinário. A depressão pode não ter desaparecido completamente, mas você agora tem mais recursos, mais esperança, mais consciência de que cura é possível. Continue buscando ajuda, continue sendo gentil consigo mesmo, continue acreditando que dias melhores virão. Você é mais forte do que a depressão. Você é amado. Você tem valor. Você vai superar isso. Continue lutando - você vale a pena."
      }
    ]
  },
  {
    id: 3,
    name: "Falta de Dinheiro",
    color: "from-green-100 to-emerald-100",
    icon: "🌱",
    days: [
      {
        day: 1,
        prayer: "Senhor, provedor de todas as coisas, hoje eu venho a Ti com minhas preocupações financeiras. O peso das contas, das dívidas, das necessidades não supridas está pesado sobre mim. Mas eu escolho confiar que Tu supres todas as minhas necessidades segundo Tuas riquezas em glória. Ajuda-me a ser sábio com os recursos que tenho, por menores que sejam. Ensina-me a diferença entre necessidades e desejos. Que eu possa confiar em Tua provisão enquanto também faço minha parte com responsabilidade e diligência. Abre portas de oportunidade, dá-me criatividade para gerar renda, e acima de tudo, que minha segurança esteja em Ti, não no dinheiro.",
        verse: "\"O meu Deus suprirá todas as necessidades de vocês, de acordo com as suas gloriosas riquezas em Cristo Jesus.\" - Filipenses 4:19",
        activity: "Faça um orçamento realista e detalhado. Liste todas as suas despesas e receitas. Identifique áreas onde você pode economizar, mesmo que sejam pequenas. Agradeça por 5 coisas que você tem e não custaram dinheiro - saúde, relacionamentos, habilidades, etc. Comece a mudar sua mentalidade de escassez para abundância.",
        conclusion: "Você deu o primeiro passo crucial para sabedoria financeira hoje - enfrentar a realidade com coragem e honestidade. Lembre-se: Deus é fiel e Ele cuida de você. Continue confiando e agindo com sabedoria. Pequenas mudanças hoje podem resultar em grandes transformações amanhã."
      },
      {
        day: 2,
        prayer: "Pai celestial, ensina-me a ser grato pelo que tenho enquanto trabalho pelo que preciso. Que eu não coloque minha segurança no dinheiro, mas em Ti, que és a fonte de toda provisão. Ajuda-me a não comparar minha situação financeira com a de outros, mas a focar em minha própria jornada. Dá-me contentamento com o que tenho, sem perder a motivação para melhorar. Que eu possa ser generoso mesmo na escassez, sabendo que não se pode superar a Deus em generosidade. Liberta-me da ansiedade financeira e da mentalidade de pobreza. Renova minha mente com Tua verdade sobre provisão e prosperidade.",
        verse: "\"Mantenham-se livres do amor ao dinheiro e contentem-se com o que vocês têm, porque Deus mesmo disse: 'Nunca o deixarei, nunca o abandonarei'.\" - Hebreus 13:5",
        activity: "Doe algo que você não usa mais - roupas, objetos, tempo. Generosidade quebra mentalidade de escassez. Pesquise uma nova habilidade que pode gerar renda extra - há muitos cursos gratuitos online. Pratique gratidão pelas pequenas coisas - uma refeição, um teto, água limpa. Escreva 10 bênçãos não-financeiras em sua vida.",
        conclusion: "Sua fé está crescendo e sua perspectiva mudando. Você está aprendendo que riqueza verdadeira não se mede apenas em dinheiro. Continue confiando que Deus abrirá portas e proverá. Você está no caminho certo, e cada passo de fé conta."
      },
      {
        day: 3,
        prayer: "Deus de abundância, Tu criaste um mundo cheio de recursos e possibilidades. Ajuda-me a ver oportunidades onde antes via apenas limitações. Dá-me criatividade para encontrar soluções, coragem para tentar coisas novas, e sabedoria para tomar decisões financeiras corretas. Que eu possa ser um bom administrador dos recursos que Tu me confiaste. Ensina-me a planejar, a poupar, a investir com sabedoria. Liberta-me de dívidas que me prendem e me impedem de avançar. Que eu possa experimentar a liberdade financeira que vem de viver dentro dos meus meios e confiar em Tua provisão.",
        verse: "\"Tragam o dízimo todo ao depósito do templo, para que haja alimento em minha casa. Ponham-me à prova', diz o Senhor dos Exércitos, 'e vejam se não vou abrir as comportas dos céus e derramar sobre vocês tantas bênçãos que nem terão onde guardá-las.\" - Malaquias 3:10",
        activity: "Crie um plano de ação financeira para os próximos 3 meses. Estabeleça metas realistas - pagar uma dívida específica, economizar um valor, aumentar renda. Pesquise formas de renda extra que se alinhem com suas habilidades. Considere vender itens que não usa mais. Cada pequena ação conta.",
        conclusion: "Você está tomando controle de suas finanças de forma proativa, e isso é empoderador. Continue planejando, agindo e confiando. Deus honra diligência e fé. Você está construindo um futuro financeiro mais saudável, um dia de cada vez."
      },
      {
        day: 4,
        prayer: "Senhor, reconheço que às vezes minha situação financeira é resultado de escolhas passadas que não foram sábias. Eu me arrependo e peço Tua ajuda para fazer escolhas melhores daqui em diante. Dá-me disciplina para resistir a gastos impulsivos e sabedoria para distinguir entre necessidades reais e desejos momentâneos. Ajuda-me a quebrar padrões financeiros destrutivos que podem ter sido passados de geração em geração em minha família. Que eu possa criar novos padrões de sabedoria financeira que abençoarão não apenas a mim, mas também às futuras gerações. Ensina-me a honrar-Te com minhas finanças.",
        verse: "\"Os planos bem elaborados levam à fartura, mas o apressado sempre acaba na pobreza.\" - Provérbios 21:5",
        activity: "Identifique um hábito financeiro destrutivo que você tem (gastos impulsivos, não acompanhar despesas, etc.) e crie um plano específico para mudá-lo. Use o método dos 30 dias - antes de comprar algo não essencial, espere 30 dias. Comece um 'fundo de emergência', mesmo que seja com valores pequenos. R$5 por semana se tornam R$260 em um ano.",
        conclusion: "Você está quebrando padrões antigos e criando novos hábitos saudáveis. Mudança de comportamento leva tempo, então seja paciente consigo mesmo. Cada escolha sábia que você faz hoje está construindo um futuro melhor. Continue firme - você está fazendo um trabalho importante."
      },
      {
        day: 5,
        prayer: "Pai provedor, hoje eu escolho confiar em Tua provisão mesmo quando não vejo de onde virá. Tu alimentas os pássaros do céu e vestes os lírios do campo - quanto mais cuidarás de mim, Teu filho amado. Ajuda-me a não me preocupar excessivamente com o amanhã, mas a fazer minha parte hoje com fidelidade. Que eu possa trabalhar com excelência, sabendo que estou trabalhando para Ti, não apenas para um salário. Abençoa o trabalho das minhas mãos. Multiplica os recursos que tenho. Que eu possa experimentar milagres de provisão que só Tu podes fazer.",
        verse: "\"Observem como crescem os lírios do campo. Eles não trabalham nem tecem. Contudo, eu digo que nem Salomão, em todo o seu esplendor, vestiu-se como um deles.\" - Mateus 6:28-29",
        activity: "Faça um 'Diário de Provisão'. Registre todas as vezes que Deus proveu para você no passado - grandes e pequenas. Quando a preocupação financeira vier, releia esse diário. Pratique 'Generosidade Estratégica' - ajude alguém que está em situação pior que a sua, mesmo que seja algo pequeno. Generosidade atrai bênçãos.",
        conclusion: "Você está aprendendo a confiar em Deus como provedor, não apenas em teoria, mas na prática diária. Continue registrando as provisões - você ficará surpreso ao ver quantas vezes Deus já te sustentou. Sua fé está crescendo, e isso mudará sua realidade financeira."
      },
      {
        day: 6,
        prayer: "Deus de sabedoria, hoje eu peço especificamente por sabedoria financeira. Que eu possa aprender a administrar bem o que tenho, a investir com inteligência, a economizar com propósito, e a gastar com consciência. Conecta-me com pessoas que podem me ensinar sobre finanças. Abre minha mente para aprender coisas novas. Que eu não tenha vergonha de buscar conhecimento, de fazer perguntas, de admitir que preciso aprender. Dá-me humildade para receber conselhos e discernimento para aplicá-los. Que eu possa ser um bom mordomo dos recursos que Tu me confiaste, multiplicando-os para Tua glória e para o bem da minha família.",
        verse: "\"Se algum de vocês tem falta de sabedoria, peça-a a Deus, que a todos dá livremente, de boa vontade; e lhe será concedida.\" - Tiago 1:5",
        activity: "Invista em educação financeira. Leia um artigo ou assista a um vídeo sobre finanças pessoais. Há muito conteúdo gratuito e de qualidade disponível. Encontre um mentor financeiro - alguém que administra bem suas finanças e pode te orientar. Crie um sistema de organização financeira - pode ser um aplicativo, uma planilha, ou até um caderno. O importante é ter controle.",
        conclusion: "Você está investindo em conhecimento, e isso é o melhor investimento que você pode fazer. Conhecimento financeiro é poder - poder de fazer escolhas melhores, de criar oportunidades, de construir segurança. Continue aprendendo. Cada nova informação é uma ferramenta para sua transformação financeira."
      },
      {
        day: 7,
        prayer: "Senhor, ao completar esta semana focada em finanças, eu Te agradeço por tudo que aprendi e por todas as mudanças que já começaram a acontecer em minha mente e em meus hábitos. Reconheço que transformação financeira é uma jornada, não um evento único. Que eu possa continuar aplicando os princípios que aprendi - sabedoria, disciplina, generosidade, confiança em Ti. Que minha relação com dinheiro seja saudável - que eu o veja como uma ferramenta, não como um deus. Que eu possa prosperar financeiramente não apenas para meu próprio benefício, mas para abençoar outros e avançar Teu reino. Obrigado por ser meu provedor fiel. Continua me ensinando, me guiando, me abençoando. Que meu testemunho financeiro glorifique Teu nome.",
        verse: "\"Lembrem-se: aquele que semeia pouco também colherá pouco, e aquele que semeia com fartura também colherá fartamente.\" - 2 Coríntios 9:6",
        activity: "Revise toda a semana. Releia suas anotações e seu orçamento. Avalie o que mudou em sua mentalidade e em suas ações. Estabeleça 3 metas financeiras para os próximos 6 meses - específicas, mensuráveis, alcançáveis. Escreva um compromisso financeiro consigo mesmo e com Deus. Celebre o progresso que você já fez. Compartilhe uma lição que aprendeu com alguém que também está lutando financeiramente.",
        conclusion: "Parabéns por completar esta jornada de transformação financeira! Você não é mais a mesma pessoa que começou há 7 dias. Você tem mais conhecimento, mais sabedoria, mais fé, e mais ferramentas práticas. Continue aplicando o que aprendeu. A transformação financeira leva tempo, mas você está no caminho certo. Deus é fiel e Ele te levará de glória em glória, de vitória em vitória. Sua história financeira está mudando, e o melhor ainda está por vir. Continue confiando, continue trabalhando, continue crescendo. Você vai prosperar!"
      }
    ]
  },
  {
    id: 4,
    name: "Casamento",
    color: "from-rose-100 to-pink-100",
    icon: "💑",
    days: [
      {
        day: 1,
        prayer: "Senhor, abençoa meu casamento de forma abundante. Ensina-me a amar como Tu amas - com paciência infinita, bondade genuína e perdão constante. Que eu possa ver meu cônjuge através dos Teus olhos, enxergando não apenas as falhas, mas também as qualidades maravilhosas que me fizeram me apaixonar. Fortalece nosso vínculo em meio aos desafios da vida. Ajuda-nos a crescer juntos, não separados. Que nosso casamento seja um reflexo do Teu amor pela igreja - sacrificial, incondicional, transformador. Dá-nos sabedoria para resolver conflitos com maturidade e graça. Que possamos ser melhores juntos do que separados.",
        verse: "\"Acima de tudo, porém, revistam-se do amor, que é o elo perfeito.\" - Colossenses 3:14",
        activity: "Escreva uma lista de 10 qualidades que você ama no seu cônjuge. Seja específico. Depois, compartilhe essa lista com ele/ela. Faça algo especial e inesperado hoje - pode ser pequeno, mas significativo. Orem juntos antes de dormir - se isso é novo para vocês, comece simples. Oração conjunta fortalece intimidade espiritual.",
        conclusion: "Você investiu no seu casamento hoje de forma intencional, e isso é precioso. Relacionamentos não crescem por acidente, mas por investimento deliberado. Continue cultivando o amor diariamente através de pequenos gestos e grandes compromissos. Você está construindo algo lindo e duradouro."
      },
      {
        day: 2,
        prayer: "Deus do amor, ajuda-me a ser paciente quando meu cônjuge me frustra, compreensivo quando não entendo suas ações, e perdoador quando sou ferido. Que eu possa lembrar que nenhum de nós é perfeito e que ambos estamos em processo de crescimento. Ensina-me a comunicar minhas necessidades com clareza e amor, sem acusações ou amargura. Que nosso casamento seja um lugar seguro onde ambos possamos ser vulneráveis, honestos e autênticos. Ajuda-nos a resolver conflitos de forma saudável, sem guardar ressentimentos. Que possamos escolher o amor todos os dias, mesmo quando não sentimos vontade.",
        verse: "\"O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha. Não maltrata, não procura seus interesses, não se ira facilmente, não guarda rancor.\" - 1 Coríntios 13:4-5",
        activity: "Tenha uma 'Conversa de Coração Aberto'. Reserve 30 minutos sem interrupções. Cada um compartilha: um sonho para o futuro, uma preocupação atual, e algo que aprecia no outro. Pratique ouvir ativamente sem interromper ou se defender. Planejem um encontro especial para a próxima semana - não precisa ser caro, mas intencional.",
        conclusion: "Seu casamento está sendo fortalecido pela sua dedicação à comunicação honesta e ao amor intencional. Continue investindo tempo de qualidade juntos. Lembre-se: grandes casamentos não acontecem por acaso, mas são construídos com escolhas diárias de amor, respeito e compromisso."
      },
      {
        day: 3,
        prayer: "Pai celestial, hoje eu oro especificamente por intimidade em nosso casamento - não apenas física, mas emocional, espiritual e intelectual. Que possamos nos conhecer profundamente e ainda assim escolher nos amar. Ajuda-nos a priorizar nosso relacionamento em meio às demandas da vida - trabalho, filhos, responsabilidades. Que possamos proteger nosso tempo juntos como sagrado. Ensina-nos a servir um ao outro com alegria, não por obrigação. Que possamos celebrar as vitórias um do outro e consolar nas derrotas. Que nosso casamento seja uma fonte de força, não de estresse.",
        verse: "\"Por essa razão, o homem deixará pai e mãe e se unirá à sua mulher, e eles se tornarão uma só carne.\" - Gênesis 2:24",
        activity: "Pratique 'Atos de Serviço'. Faça algo que normalmente é responsabilidade do seu cônjuge, sem esperar reconhecimento. Crie um ritual de conexão diária - pode ser um café da manhã juntos, uma caminhada à noite, ou 15 minutos de conversa sem celular. Escreva uma carta de amor expressando gratidão e apreciação. Seja específico sobre o que você valoriza.",
        conclusion: "Você está cultivando intimidade verdadeira, que vai muito além do superficial. Continue priorizando seu casamento e investindo em conexão profunda. Cada momento de qualidade juntos fortalece o vínculo que vocês compartilham. Vocês estão construindo uma base sólida para um casamento duradouro."
      },
      {
        day: 4,
        prayer: "Senhor, perdoa-me pelas vezes que falhei como cônjuge - pelas palavras duras, pela falta de paciência, pelo egoísmo, pela negligência. Ajuda-me a pedir perdão quando erro e a perdoar quando sou ferido. Que o perdão seja uma prática constante em nosso casamento, não algo raro. Ensina-nos a não guardar ofensas, a não trazer à tona erros passados já perdoados. Que possamos ter memória curta para as falhas um do outro e memória longa para as bondades. Cura feridas antigas que ainda afetam nosso relacionamento. Que possamos começar de novo todos os dias, com graça e misericórdia.",
        verse: "\"Suportem-se uns aos outros e perdoem as queixas que tiverem uns contra os outros. Perdoem como o Senhor lhes perdoou.\" - Colossenses 3:13",
        activity: "Pratique 'Perdão Intencional'. Se há algo não resolvido entre vocês, tenha uma conversa honesta. Peça perdão especificamente (não um 'desculpa' genérico) e ofereça perdão genuíno. Façam um pacto de não trazer à tona erros passados já perdoados. Escrevam juntos 'Regras de Conflito' - como vocês vão lidar com desacordos de forma saudável.",
        conclusion: "Você está aprendendo que perdão não é fraqueza, mas força. Casamentos saudáveis não são aqueles sem conflitos, mas aqueles que sabem resolver conflitos com graça. Continue praticando perdão rápido e amor constante. Vocês estão criando um ambiente de segurança e aceitação em seu casamento."
      },
      {
        day: 5,
        prayer: "Deus criador do casamento, protege nosso relacionamento de tudo que tenta nos separar - seja estresse externo, tentações, falta de comunicação, ou simplesmente a rotina que pode esfriar o amor. Ajuda-nos a ser intencionais em manter a chama acesa. Que possamos continuar namorando mesmo depois de casados, surpreendendo um ao outro, flertando, rindo juntos. Protege nosso casamento de influências negativas - pessoas, mídias, ou pensamentos que não honram nosso compromisso. Que possamos ser fiéis não apenas fisicamente, mas também emocionalmente. Fortalece nosso compromisso um com o outro e contigo.",
        verse: "\"Portanto, o que Deus uniu, ninguém separe.\" - Marcos 10:9",
        activity: "Identifique uma ameaça ao seu casamento (pode ser falta de tempo juntos, estresse financeiro, interferência de terceiros, etc.) e criem juntos um plano para lidar com isso. Estabeleçam 'Limites Saudáveis' - com trabalho, família estendida, tecnologia. Planejem uma 'Noite de Namoro' mensal - coloquem no calendário e tratem como compromisso inegociável.",
        conclusion: "Você está sendo proativo em proteger seu casamento, e isso é sabedoria. Não espere até que problemas se tornem crises. Continue investindo, protegendo e priorizando seu relacionamento. Um casamento forte não acontece por acidente, mas por escolhas intencionais diárias."
      },
      {
        day: 6,
        prayer: "Pai amoroso, que nosso casamento seja uma bênção não apenas para nós, mas para todos ao nosso redor. Que possamos ser exemplo de amor verdadeiro, de compromisso, de graça. Usa nosso relacionamento para encorajar outros casais, para mostrar que é possível ter um casamento feliz e saudável. Ajuda-nos a ser mentores para casais mais jovens, compartilhando não apenas nossos sucessos, mas também nossas lutas e como as superamos. Que possamos servir juntos, ter propósito juntos, fazer diferença juntos. Que nosso casamento glorifique Teu nome e avance Teu reino.",
        verse: "\"Melhor é serem dois do que um, porque maior é a recompensa do trabalho de dois. Se um cair, o amigo pode ajudá-lo a levantar-se.\" - Eclesiastes 4:9-10",
        activity: "Identifiquem juntos uma forma de servir como casal - pode ser em sua igreja, comunidade, ou ajudando outro casal. Façam algo significativo juntos que vai além de vocês mesmos. Conversem sobre o legado que querem deixar como casal. Que valores querem transmitir? Que impacto querem ter? Escrevam uma 'Declaração de Missão' do casal.",
        conclusion: "Você está elevando seu casamento a um propósito maior. Quando um casamento tem propósito além de si mesmo, ele se fortalece. Continue buscando formas de fazer diferença juntos. Vocês são mais fortes unidos, e juntos podem impactar o mundo de forma significativa."
      },
      {
        day: 7,
        prayer: "Senhor, ao completar esta semana focada em nosso casamento, eu Te agradeço por este presente precioso que é ter um companheiro de vida. Reconheço que casamento é trabalho, mas é trabalho que vale a pena. Que tudo que aprendi e pratiquei esta semana não seja esquecido, mas se torne parte de quem somos como casal. Que possamos continuar crescendo juntos, amando intencionalmente, perdoando rapidamente, servindo alegremente. Renova nosso amor quando ele esfriar. Fortalece nosso compromisso quando for testado. Que possamos envelhecer juntos, de mãos dadas, ainda apaixonados, ainda melhores amigos, ainda escolhendo um ao outro todos os dias. Obrigado por este casamento. Continua abençoando-nos e moldando-nos à Tua imagem.",
        verse: "\"Que o casamento seja honrado por todos, e o leito conjugal seja mantido puro.\" - Hebreus 13:4",
        activity: "Façam uma 'Renovação de Votos' informal. Sentem-se juntos e compartilhem o que seu casamento significa para vocês agora. Reafirmem seu compromisso um com o outro. Revisem a semana - o que aprenderam? O que vão continuar fazendo? Planejem uma celebração especial - pode ser um jantar, uma viagem, ou simplesmente um dia especial juntos. Tirem uma foto juntos e escrevam no verso a data e uma frase sobre este momento de renovação.",
        conclusion: "Parabéns por investir uma semana inteira em seu casamento! Isso demonstra compromisso e sabedoria. Seu casamento é mais forte agora do que era há 7 dias. Continue aplicando o que aprendeu. Lembre-se: o amor é uma escolha diária, e vocês estão escolhendo bem. Que vocês continuem crescendo juntos, amando profundamente, e construindo um legado de amor que durará para sempre. Vocês são uma equipe incrível. Continue lutando pelo seu casamento - ele vale cada esforço!"
      }
    ]
  },
  {
    id: 5,
    name: "Família",
    color: "from-amber-100 to-orange-100",
    icon: "🏡",
    days: [
      {
        day: 1,
        prayer: "Senhor, abençoa minha família de forma abundante. Que nosso lar seja um lugar de amor incondicional, paz verdadeira e compreensão mútua. Ajuda-me a ser paciente e amoroso com cada membro da família, reconhecendo que cada um tem suas próprias lutas e desafios. Que eu possa ser instrumento de Tua paz em minha casa. Ensina-me a ouvir mais e julgar menos, a encorajar mais e criticar menos, a abraçar mais e distanciar menos. Que nossa família seja um reflexo do Teu amor - um lugar onde cada pessoa se sente valorizada, aceita e amada exatamente como é.",
        verse: "\"Quanto a mim e à minha casa, serviremos ao Senhor.\" - Josué 24:15",
        activity: "Organize um 'Momento Família' sem eletrônicos - pode ser uma refeição, um jogo, ou simplesmente conversa. Estabeleça como regra: nada de celulares ou TV. Compartilhem histórias, risadas, e presença genuína. Expresse gratidão específica por cada membro da família - diga em voz alta o que você aprecia em cada um. Tire uma foto juntos e guarde como lembrança.",
        conclusion: "Você fortaleceu os laços familiares hoje através de presença intencional e palavras de afirmação. Continue criando esses momentos de conexão. Sua família é um presente precioso de Deus, e cada momento investido nela é um tesouro que durará para sempre."
      },
      {
        day: 2,
        prayer: "Pai celestial, cura as feridas em minha família. Onde há conflito não resolvido, traz paz e reconciliação. Onde há mágoa antiga, traz perdão e cura. Onde há distância emocional, traz proximidade e conexão. Ajuda-me a ser ponte, não muro. Que eu possa iniciar conversas difíceis com amor e humildade. Dá-me coragem para pedir perdão onde errei e graça para perdoar onde fui ferido. Que possamos crescer em amor e união, deixando para trás padrões destrutivos e construindo novos padrões saudáveis. Restaura relacionamentos quebrados em nossa família.",
        verse: "\"Como é bom e agradável quando os irmãos convivem em união!\" - Salmos 133:1",
        activity: "Identifique um relacionamento familiar que precisa de cura. Tome a iniciativa - faça uma ligação, envie uma mensagem, ou marque um encontro. Se há algo não resolvido, tenha coragem de abordar com amor. Peça perdão se necessário ou ofereça perdão a alguém. Faça uma refeição especial juntos - cozinhar e comer juntos cria conexão. Inicie uma nova tradição familiar positiva.",
        conclusion: "Você está construindo pontes e curando relacionamentos, e isso requer coragem imensa. Continue sendo instrumento de paz em sua família. O amor sempre vence, e cada passo em direção à reconciliação é uma vitória. Você está fazendo diferença."
      },
      {
        day: 3,
        prayer: "Deus de gerações, hoje eu oro por cada membro da minha família individualmente. [Ore especificamente por cada pessoa - pais, cônjuge, filhos, irmãos]. Que Tu supras as necessidades específicas de cada um. Protege-os de todo mal. Guia-os em suas decisões. Fortalece-os em suas fraquezas. Celebra com eles em suas vitórias. Consola-os em suas dores. Que cada um possa conhecer Teu amor de forma pessoal e profunda. Ajuda-me a ser suporte, encorajamento e bênção para cada membro da minha família. Que eu possa ver e atender às necessidades específicas de cada um.",
        verse: "\"Portanto, enquanto temos oportunidade, façamos o bem a todos, especialmente aos da família da fé.\" - Gálatas 6:10",
        activity: "Faça algo especial e personalizado para cada membro da família - algo que mostre que você realmente conhece e se importa com eles. Pode ser pequeno, mas significativo. Escreva uma nota de encorajamento para cada pessoa. Ore especificamente por cada um, pedindo a Deus que revele como você pode abençoá-los melhor. Pergunte a cada membro: 'Como posso te ajudar esta semana?'",
        conclusion: "Você está demonstrando amor de forma prática e personalizada. Cada pessoa em sua família se sentiu vista e valorizada hoje. Continue prestando atenção às necessidades individuais. Amor verdadeiro é específico, não genérico. Você está amando bem."
      },
      {
        day: 4,
        prayer: "Senhor, ensina-me a honrar minha família. Que eu possa honrar meus pais, mesmo quando não concordo com tudo. Que eu possa respeitar meu cônjuge, mesmo em meio a diferenças. Que eu possa valorizar meus filhos, reconhecendo sua individualidade. Que eu possa apreciar meus irmãos, celebrando quem eles são. Ajuda-me a falar bem da minha família, não apenas dentro de casa, mas também fora. Que minhas palavras construam, não destruam. Que minha atitude inspire, não desanime. Que eu possa ser motivo de orgulho para minha família, assim como eles são para mim.",
        verse: "\"Honra teu pai e tua mãe, a fim de que tenhas vida longa na terra que o Senhor teu Deus te dá.\" - Êxodo 20:12",
        activity: "Pratique 'Honra Intencional'. Fale bem de cada membro da família para outras pessoas - na presença deles e na ausência. Faça algo que honre a história da sua família - organize fotos antigas, escreva histórias familiares, ou simplesmente pergunte aos mais velhos sobre o passado. Estabeleça uma 'Regra de Ouro Familiar': só falar dos outros o que você gostaria que falassem de você.",
        conclusion: "Você está criando uma cultura de honra em sua família. Palavras têm poder - poder de construir ou destruir. Continue escolhendo palavras que edificam. Quando você honra sua família, você está plantando sementes de respeito e amor que crescerão por gerações."
      },
      {
        day: 5,
        prayer: "Pai celestial, que nossa família seja um lugar de crescimento para todos. Que possamos nos desafiar a ser melhores, não por crítica, mas por encorajamento. Que possamos celebrar os sucessos uns dos outros sem inveja. Que possamos apoiar uns aos outros em tempos difíceis sem julgamento. Ajuda-nos a criar um ambiente onde é seguro falhar, aprender e tentar novamente. Que nossa casa seja um lugar de graça, onde erros são oportunidades de crescimento, não motivos de vergonha. Que possamos crescer juntos em sabedoria, em caráter, em fé.",
        verse: "\"Assim como o ferro afia o ferro, o homem afia o seu companheiro.\" - Provérbios 27:17",
        activity: "Tenha uma 'Conversa de Crescimento' em família. Cada pessoa compartilha: uma área onde quer crescer e como a família pode ajudar. Estabeleçam metas familiares - podem ser espirituais, relacionais, ou práticas. Criem um sistema de encorajamento mútuo. Leiam juntos um livro ou façam um estudo bíblico em família. Aprendam algo novo juntos.",
        conclusion: "Você está investindo no crescimento coletivo da sua família. Famílias que crescem juntas permanecem juntas. Continue criando oportunidades de aprendizado e desenvolvimento. Vocês estão se tornando melhores juntos, e isso é lindo de se ver."
      },
      {
        day: 6,
        prayer: "Deus protetor, coloca uma cerca de proteção ao redor da minha família. Protege-nos de todo mal - físico, emocional, espiritual. Guarda nossos corações de influências negativas. Protege nossos relacionamentos de divisão. Guarda nossa casa de conflitos destrutivos. Que possamos ser sábios sobre o que permitimos entrar em nossa casa - seja através de mídias, amizades, ou atividades. Ajuda-nos a criar limites saudáveis que protejam nossa paz familiar. Que nossa família seja um refúgio seguro em meio a um mundo caótico. Que cada membro saiba que sempre tem um lugar para voltar, sempre tem pessoas que o amam incondicionalmente.",
        verse: "\"Mas eu e a minha casa serviremos ao Senhor.\" - Josué 24:15",
        activity: "Façam uma 'Auditoria Familiar'. Avaliem juntos: O que está entrando em nossa casa que não deveria? (mídias negativas, hábitos destrutivos, etc.). O que está faltando que deveria estar presente? (tempo juntos, conversas profundas, etc.). Estabeleçam 'Valores Familiares' - 5 valores que são inegociáveis em sua casa. Escrevam e coloquem em lugar visível. Orem juntos pela proteção da família.",
        conclusion: "Você está sendo proativo em proteger sua família. Proteção não é controle, mas sabedoria. Continue estabelecendo limites saudáveis e criando um ambiente seguro. Sua família é um tesouro que vale a pena proteger com toda diligência."
      },
      {
        day: 7,
        prayer: "Senhor, ao completar esta semana focada em família, meu coração transborda de gratidão. Obrigado por cada pessoa que faz parte da minha família - com todas as imperfeições, desafios, e também com todo o amor, apoio e alegria. Que tudo que aprendi e pratiquei esta semana se torne parte permanente de como vivemos como família. Que possamos continuar investindo uns nos outros, perdoando rapidamente, amando incondicionalmente, crescendo juntos. Que nossa família seja uma bênção não apenas para nós mesmos, mas para todos que entram em contato conosco. Que possamos deixar um legado de amor, fé e união para as próximas gerações. Obrigado por esta família. Continua nos moldando, nos unindo, nos abençoando. Que sempre sirvamos a Ti juntos.",
        verse: "\"Eis que os filhos são herança do Senhor, e o fruto do ventre, o seu galardão.\" - Salmos 127:3",
        activity: "Façam uma 'Celebração Familiar'. Revisem a semana juntos - o que aprenderam? Como cresceram? Criem uma 'Cápsula do Tempo Familiar' - cada pessoa escreve algo sobre este momento, tirem fotos, guardem lembranças. Estabeleçam um compromisso familiar para o futuro - como vocês vão continuar priorizando a família? Planejem algo especial para o próximo mês. Orem juntos agradecendo por cada membro da família.",
        conclusion: "Parabéns por dedicar uma semana inteira à sua família! Isso demonstra que você entende o valor inestimável dos relacionamentos familiares. Sua família é mais forte, mais unida, mais conectada agora. Continue investindo nesse tesouro. Lembre-se: no final da vida, não são conquistas profissionais ou bens materiais que importam, mas os relacionamentos que cultivamos. Você está investindo no que realmente importa. Que sua família continue crescendo em amor, fé e união. Vocês são uma bênção uns para os outros e para o mundo. Continue amando bem!"
      }
    ]
  },
  {
    id: 6,
    name: "Propósito de Vida",
    color: "from-indigo-100 to-purple-100",
    icon: "⭐",
    days: [
      {
        day: 1,
        prayer: "Senhor, criador de todas as coisas, revela-me o propósito que tens para minha vida. Sei que não fui criado por acaso, mas com intenção divina e propósito específico. Ajuda-me a descobrir meus dons únicos, meus talentos especiais, minhas paixões profundas. Que eu possa usá-los não apenas para meu próprio benefício, mas para Tua glória e para abençoar outros. Tira de mim a confusão, a dúvida, o medo de não ser suficiente. Mostra-me que meu valor não está no que faço, mas em quem sou em Ti. Mas também mostra-me o que Tu me chamaste para fazer nesta terra. Que eu possa viver com propósito, não apenas existir sem direção.",
        verse: "\"Porque sou eu que conheço os planos que tenho para vocês', diz o Senhor, 'planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.\" - Jeremias 29:11",
        activity: "Faça um exercício de autodescoberta. Liste 10 coisas que você ama fazer - atividades que te fazem perder a noção do tempo. Identifique 5 talentos ou habilidades que você possui - coisas que você faz bem naturalmente. Escreva 3 causas ou problemas no mundo que tocam seu coração profundamente. Reflita: onde essas três listas se encontram? Aí pode estar uma pista do seu propósito.",
        conclusion: "Você deu o primeiro passo crucial para descobrir seu propósito - olhar para dentro com honestidade e curiosidade. Continue explorando. Deus revelará o caminho passo a passo. Você foi criado com um propósito único e maravilhoso. Confie no processo de descoberta."
      },
      {
        day: 2,
        prayer: "Deus de propósito, guia meus passos nesta jornada de descoberta. Que eu possa viver cada dia com intenção, sabendo que minha vida tem significado e valor profundos em Ti. Ajuda-me a não comparar meu propósito com o de outros. Cada pessoa tem um chamado único, e o meu é especial à sua própria maneira. Liberta-me da pressão de ter que fazer algo grandioso aos olhos do mundo. Que eu possa entender que propósito não é sempre sobre palcos grandes, mas sobre fidelidade nas coisas pequenas. Que eu possa impactar meu círculo de influência, por menor que seja, de forma significativa.",
        verse: "\"Pois somos criação de Deus realizada em Cristo Jesus para fazermos boas obras, as quais Deus preparou de antemão para que nós as praticássemos.\" - Efésios 2:10",
        activity: "Defina uma meta de curto prazo (próximos 3 meses) alinhada com seus valores e possíveis propósitos. Seja específico e realista. Faça algo hoje, por menor que seja, que te aproxime do seu propósito. Pode ser ler um artigo, fazer um curso online, conversar com alguém da área. Converse com alguém que te inspira - pergunte sobre a jornada dessa pessoa para encontrar propósito.",
        conclusion: "Você está caminhando ativamente em direção ao seu propósito, não apenas pensando sobre ele. Continue dando passos práticos. Cada ação, por menor que seja, te leva mais perto. Sua vida tem significado e impacto. Continue confiando e agindo."
      },
      {
        day: 3,
        prayer: "Pai celestial, ajuda-me a entender que meu propósito não é estático, mas pode evoluir ao longo da vida. O que Tu me chamas para fazer aos 20 pode ser diferente aos 40 ou aos 60. Dá-me flexibilidade para me adaptar às diferentes estações da vida. Que eu possa ser fiel no que Tu colocas diante de mim hoje, confiando que isso me prepara para o que virá amanhã. Ensina-me a ver cada experiência - até as difíceis - como parte da preparação para meu propósito maior. Que eu não desperdice tempo desejando estar em outra fase, mas que aproveite plenamente onde estou agora.",
        verse: "\"Há tempo para tudo, e um momento certo para cada coisa debaixo do céu.\" - Eclesiastes 3:1",
        activity: "Faça uma 'Linha do Tempo da Vida'. Desenhe sua vida até agora, marcando momentos significativos - desafios superados, lições aprendidas, vitórias conquistadas. Reflita: como cada experiência te preparou para onde você está hoje? Escreva sobre a estação atual da sua vida - o que Deus pode estar te ensinando agora? Como você pode ser fiel nesta fase específica?",
        conclusion: "Você está ganhando perspectiva sobre sua jornada. Nada foi desperdiçado - cada experiência tem propósito. Continue sendo fiel onde você está, confiando que Deus está te preparando para o que vem a seguir. Sua história está sendo escrita com propósito divino."
      },
      {
        day: 4,
        prayer: "Senhor, dá-me coragem para viver meu propósito, mesmo quando isso significa sair da zona de conforto. Muitas vezes o medo me paralisa - medo de falhar, medo de ser julgado, medo de não ser suficiente. Ajuda-me a lembrar que Tu não me deste espírito de covardia, mas de poder, amor e equilíbrio. Que eu possa dar passos de fé, mesmo quando não vejo o caminho completo. Que eu possa confiar que Tu me equipaste com tudo que preciso para cumprir o propósito que me deste. Tira de mim a procrastinação e a dúvida. Enche-me de ousadia santa para fazer o que Tu me chamas para fazer.",
        verse: "\"Não fui eu que lhe ordenei? Seja forte e corajoso! Não se apavore, nem se desanime, pois o Senhor, o seu Deus, estará com você por onde você andar.\" - Josué 1:9",
        activity: "Identifique um medo específico que está te impedindo de perseguir seu propósito. Escreva sobre ele - de onde vem? É baseado em verdade ou em mentira? Faça uma coisa hoje que te assusta, mas que te aproxima do seu propósito. Pode ser pequena - enviar um email, fazer uma ligação, compartilhar uma ideia. Crie uma 'Declaração de Coragem' - uma frase que você repetirá quando o medo vier.",
        conclusion: "Você está enfrentando seus medos com coragem, e isso é heroico. Coragem não é ausência de medo, mas ação apesar do medo. Continue dando passos corajosos. Cada vez que você age apesar do medo, você se torna mais forte. Você foi feito para isso."
      },
      {
        day: 5,
        prayer: "Deus de comunidade, ajuda-me a entender que não preciso descobrir e viver meu propósito sozinho. Conecta-me com pessoas que podem me ajudar, me orientar, me desafiar, me apoiar. Que eu possa ser humilde para aprender com outros que já caminharam por onde estou caminhando. Que eu também possa ser generoso em ajudar outros que estão começando sua jornada. Que meu propósito não seja apenas sobre mim, mas sobre como posso contribuir para algo maior. Que eu possa encontrar meu lugar em Teu corpo, usando meus dons para edificar outros.",
        verse: "\"Assim como cada um de nós tem um corpo com muitos membros e esses membros não exercem todos a mesma função, assim também em Cristo nós, que somos muitos, formamos um corpo, e cada membro está ligado a todos os outros.\" - Romanos 12:4-5",
        activity: "Identifique 2-3 pessoas que podem ser mentores ou conselheiros em sua jornada de propósito. Entre em contato com pelo menos uma delas. Procure uma comunidade ou grupo relacionado à sua área de propósito - pode ser online ou presencial. Pense em como seu propósito pode servir outros. Propósito verdadeiro sempre tem um elemento de contribuição. Faça algo hoje que ajude alguém.",
        conclusion: "Você está construindo uma rede de apoio, e isso é sabedoria. Ninguém cumpre seu propósito sozinho. Continue se conectando, aprendendo e servindo. Juntos somos mais fortes, mais sábios, mais eficazes. Você está no caminho certo."
      },
      {
        day: 6,
        prayer: "Pai amoroso, ajuda-me a ser paciente com o processo. Descobrir e viver propósito é uma jornada, não um evento único. Haverá tentativas e erros, desvios e recomeços, e tudo bem. Que eu não desista quando as coisas não saírem como planejado. Que eu possa ver 'falhas' como aprendizados, não como fracassos. Dá-me perseverança para continuar quando for difícil, e humildade para ajustar o curso quando necessário. Que eu possa celebrar pequenos progressos, não apenas grandes conquistas. Que eu possa desfrutar da jornada, não apenas focar no destino.",
        verse: "\"Não que eu já tenha obtido tudo isso ou tenha sido aperfeiçoado, mas prossigo para alcançá-lo, pois para isso também fui alcançado por Cristo Jesus.\" - Filipenses 3:12",
        activity: "Crie um 'Diário de Propósito'. Registre insights, aprendizados, tentativas, sucessos e desafios. Revise-o regularmente. Estabeleça marcos de progresso - não apenas o objetivo final, mas passos intermediários. Celebre quando alcançar cada marco. Pratique autocompaixão. Escreva uma carta gentil para si mesmo sobre a jornada, reconhecendo que você está fazendo o melhor que pode.",
        conclusion: "Você está aprendendo a ser paciente e gentil consigo mesmo na jornada. Isso é maturidade. Continue progredindo, um passo de cada vez. Não há pressa - Deus está no controle do timing. Você está exatamente onde precisa estar neste momento."
      },
      {
        day: 7,
        prayer: "Senhor, ao completar esta semana de busca por propósito, meu coração está cheio de esperança e clareza. Obrigado por me mostrar que minha vida tem significado, que fui criado com intenção, que tenho um papel único a desempenhar neste mundo. Que tudo que descobri esta semana não seja esquecido, mas se torne o fundamento sobre o qual construo minha vida daqui em diante. Que eu possa viver cada dia com propósito, fazendo escolhas alinhadas com meu chamado. Que eu possa impactar meu mundo, por menor que seja meu círculo de influência. Que minha vida conte para algo maior que eu mesmo. Que ao final dos meus dias, eu possa olhar para trás e ver uma vida bem vivida, uma vida de propósito, uma vida que glorificou Teu nome. Obrigado por me criar com propósito. Continua me guiando, me moldando, me usando. Que eu seja fiel ao chamado que me deste.",
        verse: "\"Combati o bom combate, terminei a corrida, guardei a fé.\" - 2 Timóteo 4:7",
        activity: "Escreva uma 'Declaração de Propósito Pessoal' - um parágrafo que resume quem você é, o que você valoriza, e como você quer impactar o mundo. Seja específico mas flexível. Crie um 'Plano de Ação de 90 Dias' - passos concretos que você vai dar nos próximos 3 meses para viver seu propósito. Compartilhe sua declaração de propósito com alguém de confiança e peça que te responsabilize. Celebre esta semana de descoberta - você cresceu imensamente.",
        conclusion: "Parabéns por completar esta jornada profunda de descoberta de propósito! Você não é mais a mesma pessoa que começou há 7 dias. Você tem mais clareza, mais direção, mais confiança em quem você é e para que foi criado. Continue vivendo intencionalmente. Seu propósito não é algo que você encontra uma vez e pronto - é algo que você vive diariamente através de escolhas alinhadas com seu chamado. Você foi criado para fazer diferença. Você tem dons únicos que o mundo precisa. Não esconda sua luz - deixe-a brilhar. Viva com propósito, ame com intensidade, impacte com intencionalidade. Sua vida importa. Você importa. Continue caminhando em seu propósito. O melhor ainda está por vir!"
      }
    ]
  }
];

// Interface para o progresso salvo no LocalStorage
interface PrayerProgress {
  themeId: number;
  currentDay: number;
  lastCompletedDate: string;
  notes: Record<number, string>;
  videoUrls: Record<number, string>;
}

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "themes" | "prayer">("welcome");
  const [selectedTheme, setSelectedTheme] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [notes, setNotes] = useState<string>("");
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [completed, setCompleted] = useState<boolean>(false);
  const [lastCompletedDate, setLastCompletedDate] = useState<string | null>(null);
  const [canCompleteToday, setCanCompleteToday] = useState<boolean>(true);

  const currentTheme = selectedTheme !== null ? themes.find(t => t.id === selectedTheme) : null;
  const currentDay = currentTheme?.days[selectedDay];

  // Carregar progresso do LocalStorage
  useEffect(() => {
    if (selectedTheme !== null) {
      loadProgress();
    }
  }, [selectedTheme]);

  const loadProgress = () => {
    try {
      const savedProgress = localStorage.getItem(`prayer_progress_${selectedTheme}`);
      if (savedProgress) {
        const progress: PrayerProgress = JSON.parse(savedProgress);
        setSelectedDay(progress.currentDay - 1);
        setNotes(progress.notes[progress.currentDay] || '');
        setVideoUrl(progress.videoUrls[progress.currentDay] || '');
        setLastCompletedDate(progress.lastCompletedDate);
        
        // Verifica se pode completar hoje
        if (progress.lastCompletedDate) {
          const lastDate = new Date(progress.lastCompletedDate).toDateString();
          const today = new Date().toDateString();
          setCanCompleteToday(lastDate !== today);
        }
      }
    } catch (err) {
      console.error('Erro ao carregar progresso:', err);
    }
  };

  const saveProgress = (dayCompleted: number) => {
    try {
      const existingProgress = localStorage.getItem(`prayer_progress_${selectedTheme}`);
      let progress: PrayerProgress;

      if (existingProgress) {
        progress = JSON.parse(existingProgress);
        progress.notes[dayCompleted] = notes;
        progress.videoUrls[dayCompleted] = videoUrl;
      } else {
        progress = {
          themeId: selectedTheme!,
          currentDay: dayCompleted,
          lastCompletedDate: new Date().toISOString(),
          notes: { [dayCompleted]: notes },
          videoUrls: { [dayCompleted]: videoUrl }
        };
      }

      progress.currentDay = dayCompleted;
      progress.lastCompletedDate = new Date().toISOString();

      localStorage.setItem(`prayer_progress_${selectedTheme}`, JSON.stringify(progress));
    } catch (err) {
      console.error('Erro ao salvar progresso:', err);
    }
  };

  const handleStartJourney = () => {
    setScreen("themes");
  };

  const handleSelectTheme = (themeId: number) => {
    setSelectedTheme(themeId);
    setSelectedDay(0);
    setScreen("prayer");
    setNotes("");
    setVideoUrl("");
    setCompleted(false);
    setCanCompleteToday(true);
  };

  const handleComplete = () => {
    if (!canCompleteToday) {
      alert("Você já completou a oração de hoje! Volte amanhã para continuar sua jornada. 🙏");
      return;
    }

    setCompleted(true);
    const completedDay = selectedDay + 1;
    
    // Salva progresso no LocalStorage
    saveProgress(completedDay);
    
    setTimeout(() => {
      if (currentTheme && selectedDay < currentTheme.days.length - 1) {
        setSelectedDay(selectedDay + 1);
        setNotes("");
        setVideoUrl("");
        setCompleted(false);
        setCanCompleteToday(false);
        setLastCompletedDate(new Date().toISOString());
      } else {
        // Completou todos os 7 dias
        setScreen("themes");
        setSelectedTheme(null);
        setSelectedDay(0);
      }
    }, 3000);
  };

  // Tela de Boas-vindas
  if (screen === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 p-6 rounded-full shadow-2xl">
                <Heart className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Jornada de Oração
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-xl mx-auto">
              7 dias de reflexão profunda, crescimento espiritual e conexão transformadora com o divino
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-800">Orações Profundas</h3>
                <p className="text-sm text-gray-600">7 dias de conexão e transformação</p>
              </div>
              <div className="space-y-2">
                <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="font-semibold text-gray-800">Versículos Inspiradores</h3>
                <p className="text-sm text-gray-600">Palavras que tocam o coração</p>
              </div>
              <div className="space-y-2">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <Activity className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800">Atividades Práticas</h3>
                <p className="text-sm text-gray-600">Transforme reflexão em ação</p>
              </div>
            </div>
          </div>

          <Button
            onClick={handleStartJourney}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-12 py-6 text-lg rounded-full shadow-2xl hover:shadow-purple-300 transition-all duration-300 hover:scale-105"
          >
            Começar Jornada
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Tela de Escolha de Temas
  if (screen === "themes") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Escolha Seu Tema
            </h2>
            <p className="text-lg text-gray-600">
              Selecione o tema que mais ressoa com seu coração neste momento
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themes.map((theme) => (
              <Card
                key={theme.id}
                onClick={() => handleSelectTheme(theme.id)}
                className={`p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-gradient-to-br ${theme.color} border-0`}
              >
                <div className="space-y-4">
                  <div className="text-5xl">{theme.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800">{theme.name}</h3>
                  <p className="text-gray-600">{theme.days.length} dias de jornada profunda</p>
                  <Button className="w-full bg-white/80 hover:bg-white text-gray-800 shadow-md">
                    Iniciar
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Tela de Oração Diária
  if (screen === "prayer" && currentTheme && currentDay) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
          {/* Header */}
          <div className={`bg-gradient-to-br ${currentTheme.color} rounded-3xl p-6 md:p-8 shadow-xl`}>
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => setScreen("themes")}
                className="text-gray-700 hover:bg-white/50"
              >
                ← Voltar
              </Button>
              <div className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Dia {currentDay.day} de {currentTheme.days.length}
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-5xl mb-2">{currentTheme.icon}</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                {currentTheme.name}
              </h2>
              <p className="text-gray-700">Dia {currentDay.day}</p>
            </div>
          </div>

          {/* Aviso se já completou hoje */}
          {!canCompleteToday && (
            <Card className="p-4 bg-amber-50 border-amber-200">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-amber-600" />
                <p className="text-amber-800 text-sm">
                  Você já completou a oração de hoje. Volte amanhã para continuar sua jornada! 🙏
                </p>
              </div>
            </Card>
          )}

          {/* Oração do Dia */}
          <Card className="p-6 md:p-8 bg-white/80 backdrop-blur-sm shadow-xl">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-full flex-shrink-0">
                <Heart className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold text-gray-800">Oração do Dia</h3>
                <p className="text-gray-700 leading-relaxed italic text-base">
                  "{currentDay.prayer}"
                </p>
              </div>
            </div>
          </Card>

          {/* Versículo */}
          <Card className="p-6 md:p-8 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-xl border-0">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full flex-shrink-0">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold text-gray-800">Versículo do Dia</h3>
                <p className="text-gray-700 leading-relaxed text-base">
                  {currentDay.verse}
                </p>
              </div>
            </div>
          </Card>

          {/* Espaço para Anotações */}
          <Card className="p-6 md:p-8 bg-white/80 backdrop-blur-sm shadow-xl">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Suas Reflexões
              </h3>
              <Textarea
                placeholder="Escreva aqui suas reflexões, pensamentos e sentimentos sobre a oração e o versículo de hoje..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[150px] resize-none border-2 border-purple-100 focus:border-purple-300"
              />
            </div>
          </Card>

          {/* Vídeo de Aprofundamento */}
          <Card className="p-6 md:p-8 bg-white/80 backdrop-blur-sm shadow-xl">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Video className="w-5 h-5 text-pink-600" />
                Aprofunde-se no Tema
              </h3>
              <Input
                type="url"
                placeholder="Cole aqui a URL de um vídeo para aprofundar sua reflexão..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="border-2 border-pink-100 focus:border-pink-300"
              />
              {videoUrl && (
                <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-medium"
                >
                  Assistir vídeo
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </Card>

          {/* Atividade Prática */}
          <Card className="p-6 md:p-8 bg-gradient-to-br from-amber-50 to-orange-50 shadow-xl border-0">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-full flex-shrink-0">
                <Activity className="w-6 h-6 text-amber-600" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold text-gray-800">Atividade do Dia</h3>
                <p className="text-gray-700 leading-relaxed text-base">
                  {currentDay.activity}
                </p>
              </div>
            </div>
          </Card>

          {/* Mensagem de Conclusão */}
          {!completed ? (
            <Card className="p-6 md:p-8 bg-gradient-to-br from-green-50 to-emerald-50 shadow-xl border-0">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800">Pronto para Concluir?</h3>
                <p className="text-gray-700 leading-relaxed text-base">
                  {currentDay.conclusion}
                </p>
                <Button
                  onClick={handleComplete}
                  disabled={!canCompleteToday}
                  className={`w-full ${
                    canCompleteToday
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
                      : 'bg-gray-300 cursor-not-allowed'
                  } text-white py-6 text-lg rounded-full shadow-xl transition-all duration-300`}
                >
                  {canCompleteToday ? (
                    <>
                      Concluir Dia {currentDay.day}
                      <Check className="ml-2 w-5 h-5" />
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 w-5 h-5" />
                      Volte amanhã para continuar
                    </>
                  )}
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="p-6 md:p-8 bg-gradient-to-br from-purple-100 to-pink-100 shadow-xl border-0 animate-in fade-in duration-500">
              <div className="text-center space-y-4">
                <div className="bg-gradient-to-br from-purple-400 to-pink-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Parabéns! 🎉</h3>
                <p className="text-gray-700 leading-relaxed">
                  Você completou o dia {currentDay.day}. {selectedDay < 6 ? 'Volte amanhã para continuar sua jornada espiritual!' : 'Você completou toda a jornada de 7 dias! Que transformação incrível! 🙏'}
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    );
  }

  return null;
}
