function ListRender(){
    const items=["Apple","Banana","orange"];
    return(
        <ul>
            {
                items.map((item,index)=>(
                  <li key={index}>{item}</li>
                ))
            }
        </ul>
    );
}
export default ListRender;