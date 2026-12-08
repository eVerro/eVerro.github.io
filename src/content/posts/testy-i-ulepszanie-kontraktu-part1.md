---
title: "Testy i ulepszanie kontraktu - part 1"
pubDate: 2018-07-11
description: "Nasz pierwszy kontrakt działa tylko dla jednego dokumentu. Warto zwiększyć jego funkcjonalność a przy okazji zautomatyzować testy. Dzisiaj testy i ulepszanie ko"
heroImage: "/wp-content/uploads/2018/07/Testy-i-ulepszanie-kontraktu-part-1.png"
---

Nasz <a href="/pierwszy-kontrakt-na-ethereum/" target="_blank" rel="noopener">pierwszy kontrakt</a> działa tylko dla jednego dokumentu. Warto zwiększyć jego funkcjonalność a przy okazji zautomatyzować testy. Dzisiaj testy i ulepszanie kontraktu.

<h2>Zmiana wirtualnego środowiska Ethereum</h2>
Z uwagi na to, że <strong>testrpc</strong> weszło w skład narzędzi dostarczanych od <strong>Truffle</strong> postanowiłem przerzucić się na <strong>Ganache</strong> (prywatny <strong>blockchain</strong> z graficznym interfejsem - <strong>testrpc</strong> pod spodem).

Ściągamy i instalujemy <a href="http://truffleframework.com/ganache/" target="_blank" rel="noopener"><strong>Ganache</strong></a>. Po uruchomieniu aplikacji powinniśmy ujrzeć interfejs graficzny z naszym <strong>blockchainem</strong>:

<img class="wp-image-275 size-full alignnone" src="/wp-content/uploads/2018/04/instalacja_ganache.png" alt="" width="640" height="388" />

Zwróćcie uwagę, na jakim porcie nasłuchuje Wasze nowe środowisko, u mnie jest to 7545. Musimy dokonać zmiany w pliku konfiguracyjnym<strong> truffle.js</strong>:

[code lang="javascript"] 
module.exports = {
 networks: {
 development: {
 host: &quot;localhost&quot;,
 port: 7545, //tutaj zmieniamy port
 network_id: &quot;*&quot;
 }
}
};
[/code]

<h2>Automatyzacja testów</h2>
Testowanie kontraktu przez konsolę na dłuższą metę może stać się męczące. <strong>Truffle</strong> daje nam możliwość zautomatyzowania testów (możemy je pisać w języku <a href="https://truffleframework.com/docs/getting_started/solidity-tests" target="_blank" rel="noopener"><strong>Solidity</strong> </a>lub w <a href="https://truffleframework.com/docs/getting_started/javascript-tests" target="_blank" rel="noopener"><strong>Javascript</strong></a>). Jeżeli jesteście na początkowym stadium programowania, to nie bagatelizujcie testów. Gdy projekt ciągle się rozwija i dodatkowo pracuje przy nim kilku programistów, to bez testów można wpędzić się w niezłe tarapaty. Wyróbcie sobie nawyk pisania zautomatyzowanych testów, będzie mniej niespodzianek.
<h3>Testy w Solidity</h3>
Tworzymy nowy plik w katalogu <strong>test </strong>o nazwie <strong>TestProofOfExistence1.sol</strong>, a w nim:

[code lang="javascript"] 
pragma solidity ^0.4.4;

import &quot;truffle/Assert.sol&quot;; //biblioteka do testowania
import &quot;truffle/DeployedAddresses.sol&quot;; // addresy do wykorzystania 
import &quot;../contracts/ProofOfExistence1.sol&quot;; // kontrakt do testowania

contract TestProofOfExistence1 {
	// pobranie adresu
	ProofOfExistence1 poe = 
ProofOfExistence1(DeployedAddresses.ProofOfExistence1());	
	
	function testNotarize() public {
	
	// wywołujemy funkcję, która hashuje i zapisuje nasz dokument w state
	poe.notarize('Kopalnia Programisty');
	
	// pobieramy state, który siedzi w zmiennej proof i zapisujemy go
	bytes32 returned = poe.proof();

	// wykonujemy tylko hashowanie z zapisaniem hasha do zmiennej expected
	bytes32 expected = poe.proofFor('Kopalnia Programisty');
	
	// porównujemy dwa obiekty i zwracamy wynik testu
	Assert.equal(returned, expected, 
&quot;Proof of Existence smart contract seems to be working!&quot;);
	}

}
[/code]

Powyższy kod wykonuje dokładnie taki sam scenariusz testów jak w poprzednim wpisie, gdy robiliśmy <a href="/pierwszy-kontrakt-na-ethereum/" target="_blank" rel="noopener">pierwsze interakcje z kontraktem przez console</a> od <strong>truffle</strong>.

Jeżeli macie uruchomione środowisko <strong>Ganache </strong>to sprawdźmy, czy nasze testy zakończą się powodzeniem:

[code lang="powershell"] 
truffle.cmd compile 
truffle.cmd migrate
truffle.cmd test
[/code]

<img class="alignnone size-full wp-image-337" src="/wp-content/uploads/2018/07/trufflecmd-test.png" alt="" width="640" height="416" />

Test zakończony sukcesem, ale kompilator zwrócił nam jedno ostrzeżenie. Do wersji 0.4.17 mogliśmy używać <strong>constant</strong> dla oznaczenia funkcji, które nie zmieniają stanu, ale wprowadzono dwa nowe oznaczenia:
<ul>
 	<li><strong>view </strong>- wskazujemy, że funkcja nie zmienia stanu w żaden sposób</li>
 	<li><strong>pure </strong>- bardziej restrykcyjna funkcja, nie zmienia stanu w żaden sposób i nawet nie odczytuje stanu obiektu</li>
</ul>
Nasze funkcja <strong>proofFor</strong> tylko korzysta z funkcji wbudowanej, nie odwołujemy się tam w żaden sposób do stanu obiektu, więc musimy zamienić <strong>constant</strong> na <strong>pure</strong>.

Po zmianie:
<img class="alignnone size-full wp-image-339" src="/wp-content/uploads/2018/07/poprawki_do_kodu-i-trufflecmd-test.png" alt="" width="640" height="271" />

Wszystko zakończone sukcesem, zwróć też uwagę co się dzieje w <strong>Ganache</strong>. Możemy sprawdzić ile bloków jest w naszej sieci, jakie pojawiły się transakcję lub zweryfikować wszystko za pomocą logów znanych nam z <strong>testrpc</strong>.

<img class="alignnone size-full wp-image-341" src="/wp-content/uploads/2018/07/Ganache_logs_consola2.png" alt="" width="640" height="910" />
<h3>Testy w Javascript</h3>
Tworzymy nowy plik w katalogu <strong>test </strong>o nazwie <strong>TestProofOfExistence2.js</strong>, a w nim:

[code lang="javascript"] 
const ProofOfExistence1 = artifacts.require('ProofOfExistence1');

contract('TestProofOfExistence2', async function() {
	let poe = await ProofOfExistence1.deployed();
	
	it('Proof of Existence notarize seems to be working!', async () =&gt; {
		await poe.notarize('Kopalnia Programisty');
		
		let returned = await poe.proof();
		let expected = await poe.proofFor('Kopalnia Programisty');
		
		assert.equal(returned, expected,'Proof of Existence notarize error');
	})
})
[/code]

<strong>Truffle</strong> używa frameworka <a href="https://mochajs.org/" target="_blank" rel="noopener"><strong>Mocha</strong> </a>do testowania w <strong>Javascript</strong>. Mamy dwie opcje do wyboru: zagnieżdżamy i używamy <strong>.THEN</strong> lub robimy to zgrabniej z <strong>ASYNC/AWAIT</strong>. Ja wybrałem opcję drugą, kod jest zdecydowanie czytelniejszy.

Wykonajmy nasze testy:

[code lang="powershell"] 
truffle.cmd test
[/code]

<img class="alignnone size-full wp-image-349" src="/wp-content/uploads/2018/07/trufflecmd-test-with-javascript.png" alt="" width="640" height="254" />

Na tym zakończmy część pierwszą, w drugiej podrasujemy nasz kontrakt i oczywiście napiszemy do niego porcję testów.
<h2>Przydatne materiały</h2>
<ul>
 	<li><a href="https://truffleframework.com/docs/getting_started/javascript-tests" target="_blank" rel="noopener">Truffle Docs - Writing tests in JavaScript</a></li>
 	<li><a href="https://truffleframework.com/docs/getting_started/solidity-tests" target="_blank" rel="noopener">Truffle Docs - Writing tests in Solidity</a></li>
 	<li><a href="https://truffleframework.com/ganache" target="_blank" rel="noopener">Truffle Ganache - One click blockchain</a></li>
 	<li><a href="https://medium.com/@gus_tavo_guim/testing-your-smart-contracts-with-javascript-40d4edc2abed" target="_blank" rel="noopener">Testing Your Smart Contracts With JavaScript (Including Async/Await Promises)</a></li>
 	<li><a href="https://michalzalecki.com/ethereum-test-driven-introduction-to-solidity/" target="_blank" rel="noopener">Ethereum: Test-driven development with Solidity (part 1)</a></li>
</ul>
