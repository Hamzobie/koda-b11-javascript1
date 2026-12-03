//Callback situation
const calculateCircle = (r,callback)=>{
    let phi = 0;
    if(r%7==0){
        phi = 22/7
    }else{
        phi=3.14
    }
    return callback(r,phi)
}

const area = (r,phi)=>{
    return phi*r*r
}

const circumference = (r,phi)=>{
    return 2*phi*r
}

console.log("Luas : "+calculateCircle(14, area))
console.log("Keliling: "+calculateCircle(14, circumference))
console.log("Luas : "+calculateCircle(4, area))
console.log("Keliling: "+calculateCircle(4, circumference))
console.log("Luas : "+calculateCircle(142, area))
console.log("Keliling: "+calculateCircle(142, circumference))


// const calculateCircl = (r,callback,cb)=>{
//     return callback(r,cb)
// }
// const phiSelect =(r,callback)=>{
//     if(r%7==0){
//         return callback(r,22/7)
//     }else{
//         return callback(r,3.14)
//     }
// }

// const areac = (r,phi)=>{
//     return phi*r*r
// }

// const circumferenceC = (r,phi)=>{
//     return 2*phi*r
// }

// console.log(calculateCircl(14,phiSelect,areac))
// console.log(calculateCircl(14,phiSelect,circumferenceC))

//if else situation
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

// const circle = {
//     r : 14,
//     phiSelect : function(){
//         if(this.r%7===0){
//             return 22/7
//         }else{
//             return 3.14
//         }
//     },
//     area : function(){
//         return this.phiSelect()*this.r*this.r
//     },
//     circumference : function(){
//         return 2*this.phiSelect()*this.r
//     },
//     showCalculation : function(){
//         console.log("Luas Lingkaran : "+this.area()+" Keliling Lingkaran : "+this.circumference())
//     }
// }

// circle.r = 12
// circle.showCalculation()
// circle.r = 13
// circle.showCalculation()
// circle.r = 1
// circle.showCalculation()
// circle.r = 24
// circle.showCalculation()