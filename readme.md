### Penjelasan Callback
1. Untuk membuat callback kita perlu memiliki fungsi utama yang memiliki parameter untuk menampung callback dimana di fungsi calculateCircle terdapat dua parameter yaitu parameter r dan callback.
2. didalam fungsi utama ini terdapat variabel phi yang nilainya ditentukan oleh nilai r dimana apabila r bernilai 7 atau kelipatanyya maka phi bernilai 22/7 jika bukan maka phi bernilai 3.14
3. pada fungsi ini callback direturn dengan 2 parameter yaitu parameter r dan phi yang sudah ditentukan
4. kemudian ada fungsi yang akan digunakan dalam callback yaitu area dan circumference dimana masing-masing mereturn hasil perhitungan luas dan keliling dengan menerima parameter r dan phi yang jika dilakukan call back akan terisi nilai dari r dan phi dari fungsi utama.
5. Untuk mereturn hasil perhitungan luas kita bisa mengisi parameter fungsi calculateCircle dengan nilai jari-jari dan fungsi  area.
6. Untuk mereturn hasil perhitungan kelilling kita bisa mengisi parameter fungsi calculateCircle dengan nilai jari-jari dan fungsi circumference


### Penjelasan Method di dalam Object
1. Mulai
2. Sebuah object bernama circle yang memiliki key r, phiSeven, phiGen, area, dan circumference
3. isi value pada key r dengan jari-jari yang ditentukan
4. isi value pada key phiSeven dengan 22/7 untuk proses perhitungan apabila jari-jari adalah 7 atau kelipatannya
5. isi valu pada key phiGen dengan 3.14 untuk proses perhitungan secara general selain jari-jari bernilai 7 atau kelipatannya
6. pada key area terdapat method yang berisi variabel phi
7. kemudian phi di isi sesuai kondisi, dimana apabila r adalah kelipatan 7 maka phi akan di isi dengan nilai phiSeven
8. Apabila r bukan kelipatan 7 maka phi diisikan dengan phiGen
9. Kemudian method akan mereturn value phi* this.r *this.r
10. Kemudian pada key circumference hampir sama dengan area akan tetapi mereturn 2* phi *this.r

### Flowchart JS Looping Segitiga sama sisi

```mermaid
flowchart TB

str@{shape: sm-circ, label : start}
i@{shape: lean-r, label : i = 0}
j@{shape: lean-r, label : j=5}
k@{shape: lean-r, label : k=0}
l1@{shape: diamond, label : i < 5}
l2@{shape: diamond, label : j > i}
l3@{shape: diamond, label : k <= 5}
sg@{shape: lean-r, label : segitiga = ""}
sp@{shape: lean-r, label : spasi = ""}
out@{shape: lean-r, label : spasi+segitiga}
ip@{shape: rect, label : i++}
jm@{shape: rect, label : j--}
kp@{shape: rect, label : k++}
pspasi@{shape: rect, label : spasi += " "}
psegi@{shape: rect, label : segitiga += "* "}
stop@{shape: framed-circle}

str--->i--->l1--true-->sg--->sp--->j--->l2--true-->pspasi--->jm--->l2
l1--false-->stop
l2--false-->k--->l3--true-->psegi--->kp--->l3
l3--false-->out--->ip--->l1
```

### Flowchart JS looping Segitiga siku terbalik

```mermaid
flowchart TB
str@{shape: sm-circ, label: start}
x@{shape: lean-r, label: x = 5}
y@{shape: lean-r, label: y = x}
segi@{shape: lean-r, label: segitiga = ""}
out@{shape: lean-r, label: segitiga}
bin@{shape: rect, label: segitiga += "*" }
xm@{shape: rect, label: x--}
ym@{shape: rect,label: y--}
l1@{shape: diamond, label: x > 0}
l2@{shape: diamond, label: y > 0}
stp@{shape: framed-circle, label: stop}
str--->x --->l1--true-->segi--->y--->l2--true-->bin--->ym--->l2--false-->out--->xm--->l1
l1--false-->stp
```
### Flowchart JS looping Persegi 

```mermaid
flowchart TB

str@{shape: sm-circ, label: start}
x@{shape: lean-r, label: x = 0}
y@{shape: lean-r, label: y = 0}
per@{shape: lean-r, label: persegi=""}
l1@{shape: diamond, label: x < 5}
l2@{shape: diamond, label: y< 5}
out@{shape: lean-r, label: persegi}
con@{shape: diamond, label: x===0 || x===4 || y===0 ||y===4}
xp@{shape: rect, label: x ++}
yp@{shape: rect, label: y ++}
pb@{shape: rect, label: persegi += "* "}
ps@{shape: rect, label: persegi += "  "}
stp@{shape: framed-circle, label: stop}

str--->x --->l1 --false-->stp
l1--true-->per--->y--->l2--true-->con--true-->pb--->yp--->l2
con--false-->ps--->yp
l2--false-->out--->xp--->l1

```

### Flowchart JS looping Checkbox

```mermaid
flowchart TB

str@{shape: sm-circ,label: start}
x@{shape: lean-r, label: x = 0}
y@{shape: lean-r, label: y = 0}
per@{shape: lean-r, label: persegi=""}
l1@{shape: diamond, label: x < 5}
l2@{shape: diamond, label: y< 5}
out@{shape: lean-r, label: persegi}
con@{shape: diamond, label: (x===1 && y===2) || (x===2 && y===1)|| (x===2 && y===3)||(x===3 && y===2)}
xp@{shape: rect, label: x ++}
yp@{shape: rect, label: y ++}
pb@{shape: rect, label: persegi += "* "}
ps@{shape: rect, label: persegi += "  "}
stp@{shape: framed-circle, label: stop}

str--->x --->l1--false-->stp
l1--true-->per--->y--->l2--true-->con--true-->ps--->yp--->l2
con--false-->pb--->yp
l2--false-->out--->xp--->l1

```