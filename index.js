// let r =0
// let phi=0
// let luas=0
// let keliling=0

// r=6
// // phi = r%7==0 ? 22/7 : 3.14;
// if(r%7 ==0){
//     phi = 22/7
// }else{
//     phi=3.14
// }

// luas = phi*r*r
// keliling = 2*phi*r

// console.log("Luas Linngkaran : "+luas)
// console.log("Keliling Lingkaran : "+keliling)

const phiSelect = (r) => {
    let phi = 0;
    if(r%7 ==0){
        phi = 22/7
    }else{
        phi=3.14
    }
    return phi;
}

const luasKelilingLingkaran = (r,phi)=>{
    let luas = phi * r*r;
    let keliling = 2*phi*r ;
    return "Luas : "+luas+" Keliling : "+keliling;
}

console.log(luasKelilingLingkaran(14,phiSelect(14)))