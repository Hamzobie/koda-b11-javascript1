### Flowchart
```mermaid
flowchart TB
s@{shape: sm-circ, label: Start}
r@{shape: lean-r, label: r}
j@{shape: diamond, label: r % 7 == 0}
t@{shape: rectangle, label : phi = 22/7 }
f@{shape: rectangle, label: phi = 3.14}
hl@{shape: rectangle, label: luas = phi * r * r}
hk@{shape: rectangle, label: keliling = 2 * phi * r}
l@{shape: lean-r, label: luas}
k@{shape: lean-r, label: keliling}
st@{shape: framed-circle, label: Stop}

s--->r--->j
j-- yes -->t
j-- no -->f
t--->hl 
f--->hl
hl--->hk
hk--->l--->k--->st

```