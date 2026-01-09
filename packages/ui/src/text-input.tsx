type Proptype ={
    placeholder?: string;
    size: "small" | "medium" | "large"
    onChange: (e : any) => void

}





export function TextInput({
    placeholder,
    size,
    onChange
}: Proptype){

   return <input onChange={onChange}placeholder={placeholder} style={{
       padding: size === "small" ? 5 : size === "medium" ? 10 : 15,
       margin: size === "small" ? 5 : size === "medium" ? 10 : 15,
       borderColor: "black",
       borderWidth: 1,
       
   }} />
}


