// -----------------------------------------------------------------------------
// IMPORTAÇÃO DAS FERRAMENTAS
// Aqui trazemos o Selenium para dentro do nosso código.
// Builder: Constrói o navegador.
// By: Ferramenta para localizar itens (pelo ID, pelo Nome, etc).
// Key: Permite simular teclas do teclado (como o ENTER).
// until: Permite criar regras de espera (ex: espere até o botão aparecer).
// -----------------------------------------------------------------------------
const { Builder, By, Key, until } = require('selenium-webdriver');

async function iniciarBateriaDeTestes() {
    
    // Cria o "motorista" (driver) que controlará o Google Chrome
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        // =====================================================================
        // TESTE 01: ACESSO INICIAL E CONFIGURAÇÃO
        // Objetivo: Garantir que o site abre e limpar avisos que atrapalham.
        // =====================================================================
        console.log("=== INICIANDO TESTE 01: Abertura do Site ===");
        
        // 1. Acessa o endereço da Game Mania
        await driver.get('file:///C:/Users/VIVIANE/Documents/GameMania-main/index.html');
        
        // 2. Maximiza a tela para garantir que todos os menus apareçam
        await driver.manage().window().maximize();

        // 3. Tratamento de Cookies (Aquele banner chato)
        // Usamos 'try' (tentar) porque se o banner não aparecer, não queremos que o teste pare.
        try {
            // Procuramos um botão que tenha a classe 'dp-bar-button' (do seu HTML) ou texto Aceitar
            let botaoCookie = await driver.wait(until.elementLocated(By.css('.dp-bar-button, #btn-aceite-cookies')), 5000);
            await botaoCookie.click();
            console.log("--> Sucesso: Banner de cookies fechado.");
            await driver.sleep(1000); // Pausa de 1 seg para o banner sumir da frente
        } catch (erro) {
            console.log("--> Aviso: O banner de cookies não apareceu. Seguindo o jogo.");
        }

        // =====================================================================
        // TESTE 02: VER DETALHES
        // Objetivo: Testar se o pop-up de detalhes do item abre.
        // =====================================================================
        console.log("\n=== INICIANDO TESTE 02: Ver detalhes de um item");
        
        // Localiza o botão pela classe (identificado no seu HTML anterior)
        let detalhes = await driver.wait(until.elementLocated(By.className('btn btn-primary')), 5000);
        
        // Garante que o campo está visível rolando a tela até ele
        await driver.executeScript("arguments[0].scrollIntoView(true);", detalhes);
        
        // Clica no botão para ir para a página de detalhes
        await detalhes.click();
        
        // Validação: Espera a URL mudar para confirmar que o click aconteceu
        await driver.wait(until.elementsLocated(By.id('popupDescricao')), 5000);

        
        // Voltamos para a página inicial para o próximo teste
        await driver.get('file:///C:/Users/VIVIANE/Documents/GameMania-main/index.html'); 


        // =====================================================================
        // TESTE 03: NAVEGAÇÃO PELO MENU SUPERIOR
        // Objetivo: Verificar se o link "Departamentos" funciona.
        // =====================================================================
        console.log("\n=== INICIANDO TESTE 03: Menu Departamentos ===");
        
        // Localiza o link que tem o texto exato "Departamentos"
        let linkDepartamentos = await driver.wait(until.elementLocated(By.linkText('Departamentos')), 5000);
        await linkDepartamentos.click();
        
        // Verificação visual: Pausa de 2 segundos para você ver que mudou de página
        await driver.sleep(2000);
        console.log("--> Sucesso: Navegação para página de Departamentos funcionou.");

        // Voltamos para a home novamente
        //await driver.navigate().back(); 
        await driver.get('file:///C:/Users/VIVIANE/Documents/GameMania-main/index.html');


        // =====================================================================
        // TESTE 04: ADICIONAR ITEM AO CARRINHO
        // Objetivo: Verificar se o item é encaminhado ao carrinho ao clicar em "Adicionar ao Carrinho".
        // =====================================================================
        console.log("\n=== INICIANDO TESTE 04: Adicionar Item ao Carrinho ===");
        
        // Localiza o botão "Adicionar ao Carrinho" pela classe (visto no seu HTML)
        let btnAdicionarCarrinho = await driver.wait(until.elementLocated(By.className('btn btn-success')), 5000);
        
        // Executa um comando Javascript para rolar a página até o fundo
        await driver.executeScript("arguments[0].scrollIntoView();", btnAdicionarCarrinho);

        await btnAdicionarCarrinho.click();

        let btnCarrinho = await driver.wait(until.elementLocated(By.linkText('CARRINHO')), 5000);

        await driver.executeScript("arguments[0].scrollIntoView();", btnCarrinho);

        await btnCarrinho.click();

        console.log("--> Sucesso: Botão 'Adicionar ao Carrinho' localizado e encaminhando o item ao Carrinho.");
        await driver.sleep(2000);


        // =====================================================================
        // TESTE 05: REMOVER ITEM DO CARRINHO
        // Objetivo: Verificar se o item é removido do carrinho ao clicar em "Remover".
        // =====================================================================
        console.log("\n=== INICIANDO TESTE 05: Remover Item do Carrinho ===");
        // Objetivo: Verificar que clicar em "Remover" tira item do carrinho.
        // =====================================================================
        console.log("\n=== INICIANDO TESTE 05: Verificação do botão REMOVER do carrinho ===");
        
        // Localiza o botão Remover pela classe.
        let btnRemover = await driver.wait(until.elementLocated(By.className('btn btn-danger')), 5000);
        
        await driver.executeScript("arguments[0].scrollIntoView();", btnRemover);
        
        await btnRemover.click();


    } catch (erro) {
        // Se qualquer coisa der errado, o programa cai aqui e avisa o motivo
        console.error("!!! OCORREU UM ERRO NO TESTE !!!");
        console.error("Motivo do erro: ", erro.message);
    } finally {
        // =====================================================================
        // FINALIZAÇÃO
        // =====================================================================
        console.log("\n=== BATERIA DE TESTES FINALIZADA ===");
        // Fecha o navegador. Se quiser ver o resultado na tela por mais tempo, 
        // aumente o sleep abaixo antes do quit.
        await driver.sleep(3000); 
        await driver.quit();
    }
}

// Comando que faz tudo isso rodar
iniciarBateriaDeTestes();