
## Circuit-simulator

Circuit simulator that can be run in browser, made with electron

## installation

### Features
- moving canvas by holding left mouse button and moving mouse
- scaling canvas by mouse wheel
- placing wires, PNP and NPN transistors, resistors, switches, Cathode (-voltage) and Anode (+Voltage)
- start point of wire is aliged when is near to other wire
- by pressing control when placing new element we can align to element that was hovered when ctrl button was pressed
- mirror element by V key and K key
- exporting circuit
- importing circuit
- simulation
- selecting
- copying selection by CTRL+D
- translate currently selected cirucit's part by CTRL and mouse move
- cut selection from circuit by CTRL+X

### Exported circuits
 - PNP witch switch 
 - NPN with switch
 - Sziklai circuit
 - flip-flop (https://www.youtube.com/watch?v=EVwfBiBGdWk) [opis schematu](https://github.com/qtrez2/circuit-simulator/blob/main/flip-flop%20readme.md)
 - AND gate
 - OR gate
 - NOR gate
 - adder
 - multiplexer

### Flip-Flop Opis układu




![Circuit preview](/switch_otwarty.png "Circuit preview.")

Kiedy switch jest otwarty linia pierwsza (L1 na powyższym obrazku) oraz linia 2 (L2 na obrazku) są pod napięciem ujemnym. Linia jest wtedy podświetlona na niebiesko.


![Circuit preview](/switch_zamkniety.png "Circuit preview.")

Kiedy nastąpi zamknięcie switcha zostanie włączony tranzystor. To sprawi że napięcie zgromadzone przed rezystorem drugim (R2 na obrazku) znajdzie ujście przez włączony tranzystor. 
Prąd popłynie ze źródła - z napięcia ujemnego, przez rezystor nr 1 (R1 na obrazku) i przez otwarte złącze kolektor-emiter tranzystora znajdzie ujście w napięciu dodatnim, a więc pominie rezystor nr 2 (R2 na obrazku).

L2 zmieni swój stan na przeciwny - będzie pod napięciem dodatnim, a więc tak jak zachowuje się negator. Linia będzie wtedy podświetlona na czerwono. Linia jest pod napięciem dodatnim ponieważ tranzystor jest włączony i złącze kolektor-emiter tego tranzystora prowadzi do napięcia dodatniego (do ujścia).

![Circuit preview](/inverter+sziklai.png "Circuit preview.")

W drugiej części układu dodaliśmy jeden tranzystor NPN (T3), rezystor oraz tranzystor PNP(T2).

Linia L2 posłuży jako jego wyjście pierwszej części układu (na obrazku pierwszym i drugim), stan tej linii L2 zależy od wejścia - czyli od tego czy switch jest otwarty czy zamknięty. Jako wyjście - stan tej linii będzie sterował drugą częścią układu - czyli będzie teraz dla tranzystora T2 wejściem.

Teraz kiedy linia 2 jest w napięciu ujemnym otwiera tranzystor PNP (T2) - L2 przyłączona do bazy T2. 
Kiedy tranzystor T2 jest otwarty jego złącze emiter-kolektor znajduje się w napięciu ujemnym, które jest przyłączone do bazy tranzystora T3 - to pozwala otworzyć tranzystor NPN (T3).


![Circuit preview](/inverter+sziklai_2.png "Circuit preview.")

Teraz switchem sterujemy pośrednio tranzystorem T3.


![Circuit preview](/lustro.png "Circuit preview.")

W kolejnym kroku stworzymy odbicie lustrzane wszystkich trzech tranzystorów, czterech rezystorów i switcha.
Tak więc odpowiednio T1 to T1'  ,  T2 to T2'  ,   T3 to T3'

![Circuit preview](/krzyz.png "Circuit preview.")
![Circuit preview](/krzyz2.png "Circuit preview.")

W kolejnym kroku podłączyliśmy na krzyż obie części lustrzanego odbicia. Ten układ odpowiedzialny jest już za zapamiętywanie swojego stanu. T3 ma za zadanie odłączać T3', natomiast T3' ma za zadanie odłącząć (vice-versa) tranzystor T3, w zależności który z tych tranzystorów jest włączony to ten drugi jest wyłączony.
T3 (albo T3' jeśli układ jest w przeciwnym stanie) jest podłączony do bazy T1 (albo T1') która działa jak wcześniej wspomniany negator to znaczy rozłączą przeciwny tranzystor.

Jeśli chcemy zmienić stan układu to robimy to za pomocą switcha. Można zauważyć że switch odpowiedzialny za rozłączanie może zadziałać jako przycisk monostabilny, czyli jeśli wrócimy przyciskiem do swojej wcześniejszej pozycji to układ zapamięta swój stan i przycisk nie będzie już nic robił. Można w symulatorze zaimportować flip-flop.txt i samemu się przekonać jak to działa.
 
### TODO
 - grouping circuit's part 
