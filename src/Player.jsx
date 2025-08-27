
import "bootstrap/dist/css/bootstrap.min.css";

function Player({ name = "player-name", team = "no-team", nationality = "South-Pole", jerseyNumber = "??", age = "??", imageUrl = "Unknown" }) {
    const styles = {
        card: {
            width: '18rem',
            borderRadius: '12px',
            boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
            overflow: 'hidden',
            background: '#fff',
            margin: '1rem',
            display: 'inline-block'
        },
        img: {
            width: '100%',
            height: '180px',
            objectFit: 'cover',
            display: 'block'
        },
        body: {
            padding: '1rem',
            textAlign: 'center'
        },
        title: {
            marginBottom: '.25rem',
            fontSize: '1.25rem',
            fontWeight: 700
        },
        text: {
            color: '#6c757d',
            marginBottom: 0
        },
        list: {
            borderTop: '1px solid #e9ecef',
            background: '#fafafa',
            margin: 0,
            padding: 0,
            listStyle: 'none'
        },
        listItem: {
            display: 'flex',
            justifyContent: 'center',
            padding: '.6rem 1rem',
            color: '#343a40'
        }
    };

    return (
        <>
            <div className="card" style={styles.card}>
                <img src={imageUrl} className="card-img-top" alt="pic" style={styles.img} />
                <div className="card-body" style={styles.body}>
                    <h5 className="card-title" style={styles.title}>{name}</h5>
                    <p className="card-text" style={styles.text}>
                        {team}
                    </p>
                </div>
                <ul className="list-group list-group-flush" style={styles.list}>
                    <li className="list-group-item" style={styles.listItem}>{nationality}</li>
                    <li className="list-group-item" style={styles.listItem}>{jerseyNumber}</li>
                    <li className="list-group-item" style={styles.listItem}>{age}</li>
                </ul>
            </div>
        </>
    );
}

export default Player;