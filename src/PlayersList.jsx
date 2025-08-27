import Player from "./Player";
import Players from "./players";

function playersList() {
  return (
    <>
      {" "}
      {Players.map((p) => (
        <Player
          name={p.name}
          team={p.team}
          nationality={p.nationality}
          jerseyNumber={p.jerseyNumber}
          age={p.age}
          imageUrl={p.imageUrl}
        />
      ))}
    </>
  );
}
export default playersList;
