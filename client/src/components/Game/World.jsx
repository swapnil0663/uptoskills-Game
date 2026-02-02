import useGameStore from '../../store/gameStore';
import { ZONES, INTERACTABLES } from '../../utils/constants';
import Interactable from './Interactable';
import './World.css';

const World = ({ children }) => {
  const { cameraOffset, currentZone } = useGameStore();

  const getCurrentZoneData = () => {
    return Object.values(ZONES).find((z) => z.name === currentZone) || ZONES.VILLAGE;
  };

  const zoneData = getCurrentZoneData();

  return (
    <div
      className="world"
      style={{
        transform: `translateX(-${cameraOffset}px)`,
        background: `linear-gradient(180deg, ${zoneData.background} 0%, ${zoneData.ground} 100%)`,
      }}
    >
      {/* Ground */}
      <div
        className="ground"
        style={{
          background: zoneData.ground,
        }}
      ></div>

      {/* Render Zone Transitions */}
      {Object.values(ZONES).map((zone) => (
        <div
          key={zone.name}
          className="zone-marker"
          style={{
            left: zone.startX,
            width: zone.endX - zone.startX,
          }}
        >
          <div className="zone-label">{zone.name.toUpperCase()}</div>
        </div>
      ))}

      {/* Render Interactables */}
      {INTERACTABLES.map((item) => (
        <Interactable key={item.id} item={item} />
      ))}

      {/* Children (Player) */}
      {children}
    </div>
  );
};

export default World;
