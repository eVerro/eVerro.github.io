---
title: "Wstęp do Ethereum"
pubDate: 2018-03-26
description: "Rozpocznij swoją przygodę z najpopularniejsza platforma do budowania inteligentnych kontraktów. Za całym projektem Ethereum stoi Vitalik Buterin, polecam prezen"
heroImage: "/wp-content/uploads/2018/03/Wstęp-do-Ethereum-czysty.png"
---

Rozpocznij swoją przygodę z najpopularniejsza platforma do budowania inteligentnych kontraktów. Za całym projektem <strong>Ethereum</strong> stoi <strong>Vitalik Buterin</strong>, <a href="https://www.youtube.com/watch?v=66SaEDzlmP4" target="_blank" rel="noopener">polecam prezentację <strong>Vitalika, </strong>w której opowiada o <strong>Ethereum</strong> w 25 minut</a>. <strong>Ethereum</strong> dodatkowo generuje swoją kryptowalutę <strong>Ether </strong>(skrót <strong>ETH</strong>).

Przed rozpoczęciem tego rozdziału polecam zapoznać się z <a href="/poznaj-blockchain/" target="_blank" rel="noopener">technologią blockchain</a>.
<h2>Wstęp do Ethereum</h2>
Zakładam, że znasz podstawowe zasady działania <strong>blockchaina</strong>.

W <strong>Ethereum </strong>konta dzielimy na dwa rodzaje, zwykłych użytkowników oraz <strong>kontrakty</strong>. Wyobraź sobie, że do konta typu <strong>kontrakt</strong> dodajemy nasz kawałek kodu (robimy <strong>deploy</strong> i nasz kod jest przypisany do danego <strong>kontraktu</strong>). Za uruchomienie naszego kodu odpowiada <strong>Ethereum Virtual Machine (EVM)</strong>.

Nasz program, który będzie coś realizował, zostanie przypisany do <strong>kontraktu</strong> (innymi słowy, będzie hostowany na <strong>kontrakcie</strong> albo żeby było łatwiej można to porównać do serwera, na który wrzuciliśmy nasz kod). Inne konta w sieci za pomocą <strong>klucza publicznego </strong>(adres naszego <strong>kontraktu</strong>) będą mogły zacząć się z nim komunikować.

Gdy inni użytkownicy wejdą w interakcję z naszym <strong>kontraktem </strong>i nasz kod zacznie integrować się z innymi <strong>kontraktami</strong>, to ktoś w zdecentralizowanej sieci musi ten kod wykonać i potwierdzić autentyczność transakcji. Niektóre osoby w sieci udostępniają swoje moce obliczeniowe, ten proces nazywamy potocznie <strong>miningiem.</strong> Za część operacji musi zapłacić nasz <strong>kontrakt </strong>(czyli de facto my!). Płacimy walutą <strong>gas</strong>, jest ona zakupowana automatycznie za <b>Ether </b>znajdujące się na naszym <strong>kontrakcie</strong>. Gdy wyczerpiemy wszystkie środki na naszym koncie, to wykonanie niektórych operacji będzie niemożliwe. Dodam, że możemy zaprogramować różne typy interakcji z naszym <strong>kontraktem</strong> i tylko za niektóre płacimy a pozostałe mamy gratis (o tym później).

Całą sieć <strong>Ethereum</strong> można porównać do chmury <strong>AWS</strong>, <strong>Azure</strong> czy <strong>Google</strong>. Wykupujemy wybrane usługi i jesteśmy obciążani za określone operacje, a niektóre dostajemy w pakiecie.
<h3>Porównanie chmury do blockchaina:</h3>
<ul>
 	<li>baza danych = <strong>blockchain</strong></li>
 	<li>Function as a Service (FaaS) = <strong>kontrakt</strong></li>
 	<li>płacimy za określony ruch = <strong>płacimy za określony ruch</strong></li>
 	<li>scentralizowana sieć z centralnym zarządzaniem* = <strong>zdecentralizowana sieć peer-to-peer</strong></li>
</ul>
<em>* warto dopisać że dostawcy chmury mają różne zabezpieczenia swoich usług i proponują różne rozwiązania rozrzucenia ruchu po innych regionach</em>
<h3>Najważniejsze aspekty Ethereum:</h3>
<ul>
 	<li>mamy dwa rodzaje kont, zwykłe oraz <strong>kontrakty</strong></li>
 	<li>możemy pisać nasz własny kod i umieszczać go w sieci <strong>Ethereum</strong></li>
 	<li>nasz kod przypisany jest do konta typu <strong>kontrakt</strong></li>
 	<li>musimy wynagrodzić sieć (użytkowników) za wykonanie naszej transakcji (płacimy w walucie <strong>gas</strong>)</li>
 	<li>niektórzy użytkownicy udostępniają dla sieci swoje moce obliczeniowe - <strong>mining</strong></li>
 	<li>gdy zabraknie środków na naszym <strong>kontrakcie</strong>, to wykonanie niektórych operacji będzie niemożliwe</li>
 	<li>za uruchomienie naszego programu odpowiada <strong>Ethereum Virtual Machine (EVM)</strong></li>
 	<li>z <strong>kontraktami</strong> możemy się komunikować, bo mamy ich <strong>klucz publiczny</strong></li>
</ul>
Teoria za nami, czas <a href="/pierwszy-kontrakt-na-ethereum/">stworzyć swój pierwszy <strong>kontrakt</strong></a>!
