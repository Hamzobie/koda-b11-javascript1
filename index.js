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

// const phiSelect = (r) => {
//     let phi = 0;
//     if(r%7 ==0){
//         phi = 22/7
//     }else{
//         phi=3.14
//     }
//     return phi;
// }

// const areaCircumferenceCircle = (r,phi)=>{
//     let area = phi*r*r;
//     let circumference = 2*phi*r ;
//     return "Luas : "+area+" Keliling : "+circumference;
// }

// console.log(areaCircumferenceCircle(14,phiSelect(14)))

const circle = {
    r : 14,
    phiSeven: 22/7,
    phiGen: 3.14,
    area : function(){
        let phi = 0
        if(this.r%7===0){
            phi=this.phiSeven
        }else{
            phi=this.phiGen
        }
        return phi*this.r*this.r
    },
    circumference : function(){
        let phi = 0
        if(this.r%7===0){
            phi=this.phiSeven
        }else{
            phi=this.phiGen
        }
        return 2*phi*this.r
    }
}

console.log("Luas : "+circle.area()+" Keliling : "+circle.circumference())