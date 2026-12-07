# 🎮 Calculadora de Partidas Rankeadas

Este projeto foi desenvolvido como parte dos desafios da DIO (Digital Innovation One) para consolidar os fundamentos de lógica de programação com JavaScript.

## 🎯 Objetivo do Projeto

O sistema calcula o saldo de vitórias de jogadores (Vitórias - Derrotas) e determina o seu nível de ranqueamento com base na quantidade de vitórias, classificando-os nas seguintes categorias:
- **Ferro:** Menos de 10 vitórias
- **Bronze:** Entre 11 e 20 vitórias
- **Prata:** Entre 21 e 50 vitórias
- **Ouro:** Entre 51 e 80 vitórias
- **Diamante:** Entre 81 e 90 vitórias
- **Lendário:** Entre 91 e 100 vitórias
- **Imortal:** 101 ou mais vitórias

## 🛠️ Tecnologias e Conceitos Utilizados

- **Linguagem:** JavaScript (Node.js)
- **Lógica de Programação:** Estruturas condicionais (if/else), Funções modulares e Laços de repetição (for).
- **Estruturas de Dados:** Arrays e Objetos.

## 📝 Como funciona o código?

1. **Função calcularNivel(vitorias, derrotas):** Recebe a quantidade de vitórias e derrotas, calcula o saldo e retorna um objeto com o saldo e a string do nível correspondente.
2. **Array de Jogadores:** Uma lista de objetos que simula um banco de dados de jogadores com seus respectivos nomes, vitórias e derrotas.
3. **Laço de Repetição:** O código percorre a lista de jogadores, aplica a função de cálculo e exibe os resultados formatados no console.

## 💻 Como executar o projeto

Para testar o código, você precisa ter o Node.js instalado na sua máquina.

1. Clone o repositório no seu terminal:
git clone https://github.com/paulloxuesheng/projeto-calculadora-rankeada.git

2. Acesse a pasta do projeto:
cd projeto-calculadora-rankeada

3. Execute o arquivo:
node index.js

## 👨‍💻 Autor

Desenvolvido por **João Paulo Ferreira** durante os estudos de tecnologia.

[LinkedIn](https://www.linkedin.com/in/joaopaulo-ferreira-tech) | [GitHub](https://github.com/paulloxuesheng)
