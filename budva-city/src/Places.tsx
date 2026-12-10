import budva1 from "./assets/budva.jpg";
import budva2 from "./assets/budva4.jpg";
import budva3 from "./assets/budvanikola.jpg";

function Places() {
    return (
        <div className="palaces">

            <div className="place-list">
                <div className="place">
                    <img src={budva1} alt="старый город" />
                    <h3>Старый город</h3>
                </div>

                <div className="place">
                    <img src={budva2} alt="пляж" />
                    <h3>Пляж</h3>
                </div>

                <div className="place">
                    <img src={budva3} alt="Остов Николы" />
                    <h3>Остров Святого Николая</h3>
                </div>
            </div>
        </div>
    );
}

export default Places;