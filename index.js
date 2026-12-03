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
    phiSelect : function(){
        if(this.r%7===0){
            return 22/7
        }else{
            return 3.14
        }
    },
    area : function(phi){
        return phi*this.r*this.r
    },
    circumference : function(phi){
        return 2*phi*this.r
    }
}

console.log("Luas : "+circle.area(circle.phiSelect())+" Keliling : "+circle.circumference(circle.phiSelect()))