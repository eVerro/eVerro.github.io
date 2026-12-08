---
title: "Pierwszy kontrakt na Ethereum"
pubDate: 2018-04-07
description: "Czas rozpocząć prawdziwą przygodę z blockchain, zbudujmy nasz pierwszy kontrakt na Ethereum. Przed kodowaniem, zachęcam do zapoznania się z Wstęp do Ethereum. P"
heroImage: "/wp-content/uploads/2018/04/Pierwszy-kontrakt.png"
---

Czas rozpocząć prawdziwą przygodę z <strong>blockchain</strong>, zbudujmy nasz pierwszy kontrakt na <strong>Ethereum</strong>.

Przed kodowaniem, zachęcam do zapoznania się z <a href="/wstep-do-ethereum/" target="_blank" rel="noopener">Wstęp do Ethereum</a>.

<h2>Przygotowanie środowiska</h2>
<h3>node.js</h3>
Instalujemy środowisko uruchomieniowe <strong><a href="https://nodejs.org/en/" target="_blank" rel="noopener">node.js</a> </strong>- skorzystamy z managerem pakietów <strong>npm.</strong>
<h3>testrpc</h3>
Za pomocą <strong>npm</strong> instalujemy <strong>testrpc</strong> - dzięki niemu stworzymy wirtualne środowisko <strong>Ethereum</strong> do testowania naszej aplikacji. Czemu wirtualne? Bo lepiej przetestować swoje rozwiązanie, zanim je umieścimy w sieci i nasz <strong>kontrakt</strong> pochłonie ogromne ilości <strong>Ethereum</strong>. Jak jest dostępne środowisko testowe, to trzeba korzystać!

[code lang="powershell"]
npm install -g ethereumjs-testrpc
testrpc
[/code]

<img class="alignnone size-full wp-image-153" src="/wp-content/uploads/2018/04/uruchomienie_testrpc_2.jpg" alt="" width="640" height="533" />

Po wpisaniu <strong>testrpc</strong>, nasza wirtualna sieć do testów powinna się uruchomić i nasłuchiwać na jakimś porcie. Aplikację <strong>testrpc </strong>zostawiamy uruchomioną w tle i spróbujemy podłączyć się do naszej wirtualnej sieci.
<h3>truffle</h3>
Bardzo popularny framework do pisania własnych aplikacji na <strong>Ethereum</strong>. Instalujemy go za pomocą <strong>npm</strong> (otwieramy drugie okno <strong>Node.js</strong>, nasz serwer <strong>testrpc</strong> niech sobie chodzi):

[code lang="powershell"] 
npm install -g truffle
[/code]

Po instalacji przygotujmy nasz pierwszy projekt:

[code lang="powershell"] 
mkdir pierwszy-kontrakt
cd pierwszy-kontrakt
truffle init
[/code]

<img class="alignnone size-full wp-image-161" src="/wp-content/uploads/2018/04/truffle-init.jpg" alt="" width="640" height="238" />

Sprawdźmy, co dla nasz przygotował <strong>truffle </strong>w katalogu <strong>pierwszy-kontrakt</strong>:
<img class="alignnone size-full wp-image-163" src="/wp-content/uploads/2018/04/katalog_pierwszy_kontrakt.png" alt="" width="640" height="147" />
<ul>
 	<li>katalog <strong>contracts</strong> - nasze kontrakty napisane w języku <strong>Solidity</strong></li>
 	<li>katalog <strong>migrations </strong>- skrypty do deploya naszych kontraktów</li>
 	<li>katalog <strong>test</strong> - nasze scenariusze testowe napisane w języku <strong>Solidity</strong> lub <strong>Javascript</strong></li>
 	<li>pliki <strong>truffle.js/truffle-config.js</strong> - pliki konfiguracyjne</li>
</ul>
&nbsp;

Przygotujmy plik konfiguracyjny <strong>truffle.js </strong>(przede wszystkim musimy mu wskazać adres naszej testowej sieci <strong>Ethereum</strong>):

[code lang="javascript"] 
module.exports = {
 networks: {
 development: {
 host: &quot;localhost&quot;,
 port: 8545, //mój testrpc działa na tym porcie
 network_id: &quot;*&quot;
 }
}
};
[/code]

Spróbujmy skompilować nasz pusty projekt:

[code lang="powershell"] truffle.cmd compile [/code]

<img class="size-full wp-image-167 alignnone" src="/wp-content/uploads/2018/04/truffle-compile.png" alt="" width="640" height="58" />

Projekt się zbudował i odpowiednie pliki <strong>JSON</strong> pojawiły się w katalogu <strong>build</strong>. Czemu użyłem <strong>truffle.cmd</strong>? Używam Windowsowego <strong>Command Prompt</strong> i pliki z rozszerzenie <strong>.JS</strong> są traktowane jako plik wykonywalny (dokładny opis problemu <a href="http://truffleframework.com/docs/advanced/configuration" target="_blank" rel="noopener">tutaj</a>).
<h2>Pierwszy kontrakt na Ethereum</h2>
Środowisko przygotowane, stwórzmy nasz pierwszy projekt oparty o <a href="https://poex.io/about" target="_blank" rel="noopener">Proof of Existence</a>. Będziemy potwierdzali autentyczność dokumentów (podobny koncept jaki jest <a href="https://businessinsider.com.pl/technologie/blockchain/pko-bp-wdraza-blockchain-ze-startupem-coinfirm/3vdf4ln" target="_blank" rel="noopener">wdrażany w PKO BP</a> przez firmę <a href="http://coinfirmlab.com" target="_blank" rel="noopener">Coinfirm</a>).

Tworzymy nasz pierwszy kontrakt:

[code lang="powershell"] truffle.cmd create contract ProofOfExistence1 [/code]

Otwieramy plik <strong>ProofOfExistence1.sol</strong>, który został stworzony w katalogu <strong>contracts</strong> (ja na razie używam <a href="https://notepad-plus-plus.org/" target="_blank" rel="noopener"><strong>Notepad++</strong></a>). Zabieramy się do pisania naszego pierwszego <strong>kontraktu</strong>.

[code lang="javascript"] 
pragma solidity ^0.4.4;

// Proof of Existence contract, version 1
contract ProofOfExistence1 {
// state
bytes32 public proof;

// calculate and store the proof for a document
// transactional function
function notarize(string document) public {
proof = proofFor(document);
}
// helper function to get a document's sha256
// read-only function
function proofFor(string document) public constant returns (bytes32) {
return sha256(document);
}
}
[/code]

Kod zaczerpnięty od <a href="https://blog.zeppelin.solutions/the-hitchhikers-guide-to-smart-contracts-in-ethereum-848f08001f05" target="_blank" rel="noopener">Manuel Araoz</a>.

Słowo kluczowe <strong>contract</strong> możemy porównać do <strong>class</strong> znanych z innych języków obiektowych. Mamy naszą definicję obiektu <strong>ProofOfExistence1</strong>, a w nim:
<ul>
 	<li><b>proof - state</b>, przechowujemy w tej zmiennej skrót <strong>sha256</strong> naszego dokumentu (nasz stan obiektu)</li>
 	<li><strong>notarize - transactional function</strong>, wyliczamy skrót dla naszego dokumentu i zapisujemy go w zmiennej (funkcja zmieniająca stan naszego obiektu)</li>
 	<li><strong>proofFor - read-only function</strong>, funkcja wykonująca wbudowaną kryptograficzną funkcje <a href="https://en.wikipedia.org/wiki/SHA-2" target="_blank" rel="noopener">sha256 </a>(funkcja skrótu) i zwracająca wynik (zwróćcie uwagę że funkcja nie zmienia stanu naszego obiektu)</li>
</ul>
Czas wrzucić nasz kod do <strong>blockchaina</strong>. Przygotujmy plik migracyjny, który przeniesie nasz <strong>kontrakt</strong> do wirtualnej sieci (tworzymy plik <strong>2_deploy_contracts.js</strong> w katalogu <strong>migrations</strong>):

[code lang="javascript"] 
var ProofOfExistence1 = artifacts.require(&quot;./ProofOfExistence1.sol&quot;);

module.exports = function(deployer) {
  deployer.deploy(ProofOfExistence1);
};
[/code]

Zobaczmy nasz <strong>kontrakt</strong> w akcji:

[code lang="powershell"] 
truffle.cmd migrate 
[/code]

<img class="alignnone size-full wp-image-236" src="/wp-content/uploads/2018/04/truffle-migrate.png" alt="" width="640" height="478" />

Migracja wykonała za nas kompilację i użyła plików migracyjnych do przeniesienia naszego <strong>kontraktu</strong> do wirtualnej sieci (więcej o <a href="http://truffleframework.com/docs/getting_started/migrations" target="_blank" rel="noopener">migracji</a>).

Spójrzmy na naszą wirtualną sieć:
<img class="alignnone size-full wp-image-241" src="/wp-content/uploads/2018/04/testrpc_migrate_truffle.png" alt="" width="640" height="721" />
W naszym prywatnym <strong>blockchainie</strong> powstały trzy transakcje:
<ul>
 	<li>block 1 - stworzenie kontraktu <strong>Migrations </strong>(wygenerowany przez framework <strong>truffle</strong>)</li>
 	<li>block 2 - wywołanie funkcji <strong>setCompleted </strong>i zapisanie informacji w kontrakcie <strong>Migrations</strong> o <strong>last_completed_migration</strong></li>
 	<li>block 3 - stworzenie naszego kontraktu <strong>ProofOfExistence1</strong></li>
</ul>
<h2>Interakcja z pierwszym kontraktem</h2>
Nasz kod trafił do sieci <strong>blockchain</strong>, sprawdźmy go w akcji! Do tego celu użyjemy konsoli dostarczonej przez <strong>Truffle</strong>:

[code lang="javascript"] 
truffle.cmd console

// pobieramy nasz kontrakt
truffle(development)&gt; var poe = 
ProofOfExistence1.at(ProofOfExistence1.address)

// sprawdzamy adres naszego kontraktu
truffle(development)&gt; poe.address
0x216eb7977e390409e1ceb78f33b889c8cd0d108f
// taki adres przypisała nam sieć podczas tworzenia kontraktu (trzeci block)

// zarejestrujemy pierwszy dokument
truffle(development)&gt; poe.notarize('Kopalnia Programisty')
{ tx: '0x30f...106',
  receipt:
   { transactionHash: '0x30f...106',
     transactionIndex: 0,
     blockHash: '0x17a...12a',
     blockNumber: 5,
     gasUsed: 44545,
     cumulativeGasUsed: 44545,
     contractAddress: null,
     logs: [],
     status: 1 },
  logs: [] }
// ta funkcja zmienia stan naszego kontraktu (state)
// za zmianę zapłaciliśmy gas

// sprawdźmy jaki skrót powinien powstać dla naszego dokumentu
truffle(development)&gt; poe.proofFor('Kopalnia Programisty')
0x847b5ffe880c7dacc37fe5c2273530b83e4f410248fb852829a8c6d7b9e42f6a
// darmowa funkcja (nie zmieniamy stanu kontraktu)

// sprawdźmy jaki skrót został zapisany w naszym kontrakcie (state)
truffle(development)&gt; poe.proof()
0x847b5ffe880c7dacc37fe5c2273530b83e4f410248fb852829a8c6d7b9e42f6a
// mamy taki sam wynik, sukces!
[/code]

Nasz prosty kontrakt działa! W następnym kroku <a href="/testy-i-ulepszanie-kontraktu-part1/">ulepszymy jego działanie oraz zautomatyzujemy testy</a>.
<h3>Przydatne materiały:</h3>
<ul>
 	<li><a href="https://blog.zeppelin.solutions/the-hitchhikers-guide-to-smart-contracts-in-ethereum-848f08001f05" target="_blank" rel="noopener">Przewodnik, z którego korzystałem napisany przez Manuel Araoz</a></li>
 	<li><a href="http://solidity.readthedocs.io/en/v0.4.21/solidity-in-depth.html" target="_blank" rel="noopener">Oficjalna dokumentacja języka Solidity</a></li>
 	<li><a href="http://truffleframework.com/docs/" target="_blank" rel="noopener">Dokumentacja Truffle</a></li>
 	<li><a href="https://poex.io/about" target="_blank" rel="noopener">Poex - przykładowe użycie Proof of Existence dla dokumentów</a></li>
</ul>
