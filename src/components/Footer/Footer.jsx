import Box from "../Box/Box";

export default function Footer({icons}){
    return(
        <footer>
            {icons.map((icn)=>(
                <Box key={icn.id} icon={icn.icon} title={icn.title}/>
            ))}
        </footer>
    )
}