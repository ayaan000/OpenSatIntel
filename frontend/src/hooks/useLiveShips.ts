/**
 * Enhanced Ship Data with Geopolitical Context
 * Updated vessel list with sanctions-relevant information
 */

import { useState, useEffect, useCallback } from 'react';

export interface ShipData {
    mmsi: string;
    imo?: string;
    name: string;
    callsign?: string;
    type: 'tanker' | 'cargo' | 'container' | 'military' | 'patrol' | 'fishing' | 'passenger' | 'tug' | 'other';
    category: 'commercial' | 'military' | 'government' | 'fishing';
    flag: string;
    flagCode: string;
    latitude: number;
    longitude: number;
    heading: number;
    speed: number;
    destination?: string;
    status: 'underway' | 'anchored' | 'moored' | 'fishing' | 'restricted';
    length?: number;
    draught?: number;
    lastUpdated: string;
    // Geopolitical fields
    sanctionsRisk?: 'high' | 'medium' | 'low' | 'none';
    affiliatedEntity?: string;
    priorPortCalls?: string[];
    cargoType?: string;
    geopoliticalNotes?: string;
}

// Venezuelan waters bounding box
const VE_BOUNDS = {
    north: 13.0,
    south: 9.5,
    west: -73.0,
    east: -60.0
};

// Generate geopolitically-relevant ship data
function generateVenezuelaShips(): ShipData[] {
    const now = new Date();

    const ships: ShipData[] = [
        // Oil Tankers at Jose Terminal - Legitimate Chevron Operations
        {
            mmsi: '366998001',
            imo: '9234567',
            name: 'CHEVRON VOYAGER',
            callsign: 'WDE9834',
            type: 'tanker',
            category: 'commercial',
            flag: 'United States',
            flagCode: 'US',
            latitude: 10.18 + (Math.random() - 0.5) * 0.05,
            longitude: -64.95 + (Math.random() - 0.5) * 0.05,
            heading: 45,
            speed: 0.1,
            destination: 'HOUSTON',
            status: 'moored',
            length: 274,
            draught: 16.5,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'none',
            affiliatedEntity: 'Chevron Corporation',
            cargoType: 'Crude Oil (Merey blend)',
            geopoliticalNotes: 'Operating under OFAC License GL 44'
        },
        // Chinese COSCO-affiliated tanker
        {
            mmsi: '412001234',
            imo: '9345678',
            name: 'COSCO HOUSTON',
            callsign: 'BQCD',
            type: 'tanker',
            category: 'commercial',
            flag: 'China',
            flagCode: 'CN',
            latitude: 10.22 + (Math.random() - 0.5) * 0.08,
            longitude: -65.05 + (Math.random() - 0.5) * 0.08,
            heading: 180,
            speed: 11.8,
            destination: 'NINGBO',
            status: 'underway',
            length: 298,
            draught: 17.8,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'medium',
            affiliatedEntity: 'COSCO Shipping',
            priorPortCalls: ['Jose, VE', 'Havana, CU', 'Shanghai, CN'],
            cargoType: 'Crude Oil',
            geopoliticalNotes: 'COSCO subsidiary under prior OFAC designation (2019)'
        },
        // Russian tanker - Potential dark fleet
        {
            mmsi: '273456789',
            imo: '9123456',
            name: 'SCF URAL',
            callsign: 'UBML',
            type: 'tanker',
            category: 'commercial',
            flag: 'Russia',
            flagCode: 'RU',
            latitude: 10.35 + (Math.random() - 0.5) * 0.1,
            longitude: -64.88 + (Math.random() - 0.5) * 0.1,
            heading: 90,
            speed: 10.2,
            destination: 'INDIA',
            status: 'underway',
            length: 261,
            draught: 15.5,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'high',
            affiliatedEntity: 'Sovcomflot (SCF)',
            priorPortCalls: ['Jose, VE', 'Novorossiysk, RU', 'Sikka, IN'],
            cargoType: 'Crude Oil',
            geopoliticalNotes: 'SCF under EU/UK sanctions. Suspected STS transfers.'
        },
        // Iranian tanker - Sanctions evasion suspected
        {
            mmsi: '422012345',
            imo: '9456789',
            name: 'ARMAN 114',
            callsign: 'EPIR',
            type: 'tanker',
            category: 'commercial',
            flag: 'Iran',
            flagCode: 'IR',
            latitude: 11.50 + (Math.random() - 0.5) * 0.1,
            longitude: -68.30 + (Math.random() - 0.5) * 0.1,
            heading: 270,
            speed: 8.5,
            destination: 'UNKNOWN',
            status: 'underway',
            length: 274,
            draught: 14.2,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'high',
            affiliatedEntity: 'NITC (National Iranian Tanker Co)',
            priorPortCalls: ['Bandar Abbas, IR', 'Jose, VE'],
            cargoType: 'Condensate/Fuel Swap',
            geopoliticalNotes: 'AIS gaps detected. Fuel swap operations suspected.'
        },
        // Cuban patrol vessel
        {
            mmsi: '323001234',
            name: 'RCG GRANMA',
            type: 'patrol',
            category: 'military',
            flag: 'Cuba',
            flagCode: 'CU',
            latitude: 11.20 + (Math.random() - 0.5) * 0.1,
            longitude: -72.50 + (Math.random() - 0.5) * 0.1,
            heading: 45,
            speed: 16.0,
            status: 'underway',
            length: 62,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'medium',
            geopoliticalNotes: 'Joint Venezuela-Cuba maritime patrol'
        },
        // Venezuelan Navy vessels
        {
            mmsi: '240009001',
            name: 'ARV GUAIQUERI (F-23)',
            type: 'military',
            category: 'military',
            flag: 'Venezuela',
            flagCode: 'VE',
            latitude: 10.60 + (Math.random() - 0.5) * 0.2,
            longitude: -66.90 + (Math.random() - 0.5) * 0.2,
            heading: 45 + Math.random() * 90,
            speed: 18.5,
            status: 'underway',
            length: 99,
            lastUpdated: now.toISOString(),
            geopoliticalNotes: 'Mariscal Sucre-class frigate. Italian-built.'
        },
        {
            mmsi: '240009002',
            name: 'ARV MARISCAL SUCRE (F-21)',
            type: 'military',
            category: 'military',
            flag: 'Venezuela',
            flagCode: 'VE',
            latitude: 11.75 + (Math.random() - 0.5) * 0.1,
            longitude: -70.20 + (Math.random() - 0.5) * 0.1,
            heading: 270,
            speed: 0.5,
            destination: 'PATROL',
            status: 'anchored',
            length: 99,
            lastUpdated: now.toISOString(),
            geopoliticalNotes: 'Pennant F-21. Paraguaná patrol.'
        },
        {
            mmsi: '240009003',
            name: 'ARV LIBERTAD (PG-21)',
            type: 'patrol',
            category: 'military',
            flag: 'Venezuela',
            flagCode: 'VE',
            latitude: 10.20 + (Math.random() - 0.5) * 0.15,
            longitude: -64.10 + (Math.random() - 0.5) * 0.15,
            heading: 135,
            speed: 22.0,
            status: 'underway',
            length: 57,
            lastUpdated: now.toISOString(),
            geopoliticalNotes: 'Point-class cutter. Counter-narcotics.'
        },
        // US Navy - Caribbean monitoring
        {
            mmsi: '369970001',
            name: 'USS BILLINGS (LCS-15)',
            type: 'military',
            category: 'military',
            flag: 'United States',
            flagCode: 'US',
            latitude: 12.80 + (Math.random() - 0.5) * 0.3,
            longitude: -68.50 + (Math.random() - 0.5) * 0.3,
            heading: 180 + Math.random() * 45,
            speed: 20.5,
            status: 'underway',
            length: 118,
            lastUpdated: now.toISOString(),
            geopoliticalNotes: 'USSOUTHCOM Enhanced Counter-Narcotics Operations'
        },
        {
            mmsi: '369970002',
            name: 'USCGC FORWARD (WMEC-911)',
            type: 'patrol',
            category: 'government',
            flag: 'United States',
            flagCode: 'US',
            latitude: 12.50 + (Math.random() - 0.5) * 0.2,
            longitude: -70.00 + (Math.random() - 0.5) * 0.2,
            heading: 90,
            speed: 15.0,
            status: 'underway',
            length: 82,
            lastUpdated: now.toISOString(),
            geopoliticalNotes: 'JIATF-South counter-drug patrol'
        },
        // Container ships at Puerto Cabello
        {
            mmsi: '353001234',
            imo: '9567890',
            name: 'MSC MARIA',
            callsign: '3FDP7',
            type: 'container',
            category: 'commercial',
            flag: 'Panama',
            flagCode: 'PA',
            latitude: 10.47 + (Math.random() - 0.5) * 0.03,
            longitude: -68.02 + (Math.random() - 0.5) * 0.03,
            heading: 180,
            speed: 0.1,
            destination: 'CARTAGENA',
            status: 'moored',
            length: 366,
            draught: 14.5,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'low',
            affiliatedEntity: 'MSC (Mediterranean Shipping Co)',
            geopoliticalNotes: 'Limited container service maintained'
        },
        // Indian tanker for oil-for-diesel
        {
            mmsi: '419001234',
            imo: '9678901',
            name: 'MAHARASHTRA',
            callsign: 'VTXY',
            type: 'tanker',
            category: 'commercial',
            flag: 'India',
            flagCode: 'IN',
            latitude: 10.30 + (Math.random() - 0.5) * 0.1,
            longitude: -65.10 + (Math.random() - 0.5) * 0.1,
            heading: 180,
            speed: 12.5,
            destination: 'SIKKA',
            status: 'underway',
            length: 280,
            draught: 16.8,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'low',
            affiliatedEntity: 'Reliance Industries',
            priorPortCalls: ['Mundra, IN', 'Jose, VE'],
            cargoType: 'Crude Oil (Merey)',
            geopoliticalNotes: 'Indian refiners key buyers. Rupee payment route.'
        },
        // Suspicious vessel - AIS manipulation suspected
        {
            mmsi: '636012345',
            imo: '9789012',
            name: 'MARITIME GLORY',
            type: 'tanker',
            category: 'commercial',
            flag: 'Liberia',
            flagCode: 'LR',
            latitude: 10.80 + (Math.random() - 0.5) * 0.1,
            longitude: -67.20 + (Math.random() - 0.5) * 0.1,
            heading: 270,
            speed: 0.2,
            destination: 'FOR ORDERS',
            status: 'anchored',
            length: 274,
            draught: 12.0,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'high',
            geopoliticalNotes: 'AIS spoofing suspected. Multiple flag changes. STS activity.'
        },
        // Fishing vessels
        {
            mmsi: '240005001',
            name: 'PESQUERO MARACAY',
            type: 'fishing',
            category: 'fishing',
            flag: 'Venezuela',
            flagCode: 'VE',
            latitude: 10.90 + (Math.random() - 0.5) * 0.2,
            longitude: -68.50 + (Math.random() - 0.5) * 0.2,
            heading: Math.random() * 360,
            speed: 3.5,
            status: 'fishing',
            length: 45,
            lastUpdated: now.toISOString()
        },
        // Bulk cargo at Puerto Ordaz
        {
            mmsi: '477001234',
            imo: '9890123',
            name: 'STAR BULK JUPITER',
            type: 'cargo',
            category: 'commercial',
            flag: 'Hong Kong',
            flagCode: 'HK',
            latitude: 8.40 + (Math.random() - 0.5) * 0.1,
            longitude: -62.70 + (Math.random() - 0.5) * 0.1,
            heading: 0,
            speed: 0.1,
            destination: 'QINGDAO',
            status: 'moored',
            length: 225,
            draught: 13.8,
            lastUpdated: now.toISOString(),
            sanctionsRisk: 'none',
            cargoType: 'Iron Ore',
            geopoliticalNotes: 'Cerro Bolívar iron ore exports'
        },
        // Tug boat
        {
            mmsi: '240007001',
            name: 'REMOLCADOR BOLIVAR',
            type: 'tug',
            category: 'commercial',
            flag: 'Venezuela',
            flagCode: 'VE',
            latitude: 10.47 + (Math.random() - 0.5) * 0.02,
            longitude: -68.00 + (Math.random() - 0.5) * 0.02,
            heading: 90,
            speed: 5.5,
            status: 'underway',
            length: 32,
            lastUpdated: now.toISOString()
        }
    ];

    return ships;
}

export function useLiveShips() {
    const [ships, setShips] = useState<ShipData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

    const fetchShips = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const shipData = generateVenezuelaShips();
            setShips(shipData);
            setLastUpdate(new Date());
        } catch (e) {
            setError('Failed to fetch ship data');
            console.error('Ship fetch error:', e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchShips();
    }, [fetchShips]);

    // Update positions every 30 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setShips(prev => prev.map(ship => {
                const now = new Date();
                const speedKnots = ship.speed;
                const headingRad = ship.heading * Math.PI / 180;
                const deltaHours = 30 / 3600;

                const distanceNm = speedKnots * deltaHours;
                const deltaLat = (distanceNm / 60) * Math.cos(headingRad);
                const deltaLon = (distanceNm / 60) * Math.sin(headingRad) / Math.cos(ship.latitude * Math.PI / 180);

                let newLat = ship.latitude + deltaLat;
                let newLon = ship.longitude + deltaLon;

                newLat = Math.max(VE_BOUNDS.south, Math.min(VE_BOUNDS.north, newLat));
                newLon = Math.max(VE_BOUNDS.west, Math.min(VE_BOUNDS.east, newLon));

                let newHeading = ship.heading + (Math.random() - 0.5) * 5;
                if (newHeading < 0) newHeading += 360;
                if (newHeading >= 360) newHeading -= 360;

                return {
                    ...ship,
                    latitude: newLat,
                    longitude: newLon,
                    heading: ship.status === 'underway' ? newHeading : ship.heading,
                    lastUpdated: now.toISOString()
                };
            }));
            setLastUpdate(new Date());
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // Enhanced statistics
    const stats = {
        total: ships.length,
        commercial: ships.filter(s => s.category === 'commercial').length,
        military: ships.filter(s => s.category === 'military' || s.category === 'government').length,
        tankers: ships.filter(s => s.type === 'tanker').length,
        underway: ships.filter(s => s.status === 'underway').length,
        highRisk: ships.filter(s => s.sanctionsRisk === 'high').length,
        mediumRisk: ships.filter(s => s.sanctionsRisk === 'medium').length,
        foreignMilitary: ships.filter(s => s.category === 'military' && s.flagCode !== 'VE').length,
        byFlag: {
            US: ships.filter(s => s.flagCode === 'US').length,
            CN: ships.filter(s => s.flagCode === 'CN').length,
            RU: ships.filter(s => s.flagCode === 'RU').length,
            IR: ships.filter(s => s.flagCode === 'IR').length,
            VE: ships.filter(s => s.flagCode === 'VE').length,
        }
    };

    return { ships, loading, error, lastUpdate, stats, refetch: fetchShips };
}

export default useLiveShips;
