---
title: "Google agora permite manter o histórico de pesquisa sem treinar a sua IA — mas há um senão"
description: "O novo controlo de privacidade da Google permite aos utilizadores recusar o treino de IA mantendo o histórico de pesquisa. Mas a predefinição é a adesão, os dados anonimizados persistem durante 4 anos e as definições estão dispersas. Eis o que precisa de saber."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google separa finalmente o histórico de pesquisa do treino de IA</h2>
<p>A <strong>Google</strong> está a implementar um novo controlo de privacidade que permite aos utilizadores manter o seu histórico de pesquisa <strong>sem que esses dados sejam usados para treinar modelos de IA</strong>. A definição, chamada <strong>Search Services History</strong>, divide o que era anteriormente um único interruptor em controlos separados — um para guardar a atividade de pesquisa e outro para permitir que a Google a use para treino de IA generativa.</p>
<p>A mudança está a ser implementada globalmente ao longo dos próximos meses e representa a primeira vez que a Google oferece aos utilizadores uma forma clara de dizer "guarda o meu histórico para meu benefício, mas não treines a tua IA com ele".</p>

<h2>O que mudou e porquê</h2>
<p>Anteriormente, a definição de Atividade na Web e Apps da Google controlava tudo — o histórico de pesquisa, as recomendações personalizadas e o treino de IA num único interruptor. A nova configuração divide isto em controlos distintos:</p>
<table>
  <thead>
    <tr><th>Definição</th><th>O que controla</th><th>Predefinição</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Se a Google guarda a sua atividade de pesquisa</td><td>ATIVADO</td></tr>
    <tr><td>Guardar media</td><td>Se a Google guarda imagens, áudio e vídeo carregados</td><td>ATIVADO</td></tr>
    <tr><td>Treino de IA</td><td>Se os dados guardados treinam modelos de IA generativa</td><td>ATIVADO (desativação necessária)</td></tr>
    <tr><td>Recomendações personalizadas</td><td>Se os seus dados personalizam sugestões</td><td>ATIVADO</td></tr>
  </tbody>
</table>

<h2>Os senões que precisa de conhecer</h2>
<p>Embora os novos controlos sejam bem-vindos, apresentam ressalvas significativas:</p>

<h3>1. O treino de IA está ativado por defeito</h3>
<p>A Google não mudou os utilizadores para uma predefinição que protege a privacidade. A menos que altere ativamente as definições, os seus dados de pesquisa — incluindo imagens carregadas via Google Lens, consultas de voz e ficheiros — <strong>estão a ser usados para treinar modelos de IA</strong>. Isto aplica-se a Search, Lens, Maps, Translate, Shopping, Flights, Hotels e Gemini Live.</p>

<h3>2. Os dados anonimizados persistem até 4 anos</h3>
<p>Mesmo depois de apagar o seu histórico, uma <strong>versão anonimizada pode permanecer nos sistemas de treino de IA da Google durante até quatro anos</strong>. A eliminação desliga imediatamente os dados da sua conta, mas a cópia anónima já foi utilizada. Este é um detalhe crítico que a maioria dos utilizadores não descobrirá sem pesquisar na documentação da Google.</p>

<h3>3. As definições estão dispersas</h3>
<p>Os controlos de privacidade da Google estão distribuídos por múltiplas localizações. Se anteriormente desativou a Atividade na Web e Apps esperando que cobrisse tudo, <strong>a nova definição Search Services History significa que já não é assim</strong>. Precisa de verificar e ajustar ambas as definições separadamente — um design que os defensores da privacidade criticaram como desnecessariamente confuso.</p>

<h3>4. O âmbito vai muito além da pesquisa</h3>
<p>Search Services History abrange muito mais do que pesquisas de texto:</p>
<ul>
  <li><strong>Fotos do Google Lens</strong> — Cada imagem que captura para pesquisa visual pode ser guardada</li>
  <li><strong>Pesquisas por voz</strong> — Gravações de áudio através do Google Assistant</li>
  <li><strong>Texto do Google Translate</strong> — Texto e voz que submete para tradução</li>
  <li><strong>Consultas no Maps</strong> — Pesquisas de locais e pedidos de direções</li>
  <li><strong>Interações com o Gemini Live</strong> — Conversas com o assistente de IA da Google</li>
</ul>
<p>Como afirma a própria documentação da Google: "os seus media guardados também são usados para desenvolver e melhorar os serviços e tecnologias da Google, incluindo modelos de IA e medidas de segurança".</p>

<h2>Como recusar agora</h2>
<ol>
  <li>Vá a <strong>A minha atividade Google</strong> (myactivity.google.com) com sessão iniciada</li>
  <li>Procure <strong>Search Services History</strong> (se ainda não o vir, a implementação ainda não chegou à sua conta — verifique a Atividade na Web e Apps em alternativa)</li>
  <li>Desmarque <strong>Guardar media</strong> para impedir que imagens, áudio e vídeo sejam guardados para treino de IA</li>
  <li>Opcionalmente, desative completamente <strong>Search Services History</strong> para impedir que qualquer atividade de pesquisa treine a IA</li>
  <li>Verifique o seu histórico existente e elimine tudo o que não deseje manter</li>
</ol>
<p>Nota: Desativar Guardar media bloqueia futuros media do treino de IA mantendo intacto o seu histórico de pesquisas de texto. Para máxima privacidade, desative completamente Search Services History.</p>

<h2>Como a Google se compara com a concorrência</h2>
<ul>
  <li><strong>Google:</strong> O treino de IA é opt-out (ativado por defeito). Novos controlos separam histórico e treino</li>
  <li><strong>OpenAI (ChatGPT):</strong> A partilha de dados está ativada por defeito para contas de consumidores, com opção de desativação</li>
  <li><strong>Anthropic (Claude):</strong> Usa um modelo opt-in — Claude não usa dados de chat para treino de IA a menos que os utilizadores o permitam explicitamente</li>
  <li><strong>Apple:</strong> Processamento no dispositivo para muitas funcionalidades de IA; os acordos com editores para Siri AI usam licenciamento pay-per-use em vez de scraping</li>
</ul>
<p>A abordagem da Google é melhor do que não ter controlos, mas a sua predefinição opt-out e a retenção anonimizada de 4 anos colocam-na atrás do modelo opt-in da Anthropic e da abordagem no dispositivo da Apple.</p>

<h2>O quadro mais amplo da privacidade</h2>
<p>As novas definições da Google chegam num contexto de crescente atenção global às práticas de dados de treino de IA:</p>
<ul>
  <li>A <strong>Austrália</strong> acabou de anunciar padrões obrigatórios de IA em parte desencadeados por acessos não autorizados de IA a sistemas governamentais</li>
  <li>O <strong>AI Act da UE</strong> continua a sua implementação faseada, com requisitos de governação de dados em expansão</li>
  <li>A <strong>Apple</strong> está a assinar acordos pay-per-use com editores em vez de treinar com o seu conteúdo sem compensação</li>
</ul>
<p>Para os utilizadores, a tendência é clara: verifique as suas definições de treino de IA em cada plataforma que usa, porque as predefinições raramente favorecem a sua privacidade.</p>

<h2>Proteger os seus dados na era da IA</h2>
<p>No <a href="https://aigradelab.com">AIGradeLab</a>, avaliamos ferramentas de IA em práticas de privacidade além do desempenho. A nossa <a href="/pt/blog/best-ai-productivity-tools-2026">classificação de ferramentas de IA</a> destaca quais plataformas tratam os dados dos utilizadores de forma mais responsável.</p>
<p>Para utilizadores que querem ferramentas poderosas sem preocupações de privacidade, o <a href="https://toolcraftkit.com">ToolCraftKit</a> oferece utilitários baseados em browser que processam tudo do lado do cliente — os seus dados nunca saem do seu dispositivo e nada é enviado para servidores de treino de IA.</p>
<p>E para criadores de conteúdo que querem controlar como o seu trabalho interage com a IA, o <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> inclui guias sobre gestão de direitos digitais e estratégias de proteção de conteúdo.</p>
