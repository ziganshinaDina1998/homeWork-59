interface Props {
    text: string;
}

const JokeCard = ({ text }: Props) => {
    return (
        <article className="JokeCard">
            <p>{text}</p>
        </article>
    );
};

export default JokeCard;