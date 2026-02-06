export default function Search({ onChange }: { onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
    return (
        <input type="text" placeholder="Search pokemon" onChange={onChange} />
    )
}   