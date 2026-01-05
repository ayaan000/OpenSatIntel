/**
 * Aircraft Tracking Service
 * Interface for ADS-B data from OpenSky Network
 */

import axios from 'axios';
import { logger } from '../config/logger';
import { config } from '../config/environment';
import type { AircraftPosition } from '../types';

interface AircraftQueryOptions {
    regionId?: string;
    bbox?: string;
    limit?: number;
}

export class AircraftTrackingService {
    private readonly baseUrl = 'https://opensky-network.org/api';

    /**
     * Get aircraft positions in a region
     */
    async getPositions(options: AircraftQueryOptions): Promise<AircraftPosition[]> {
        logger.debug('Fetching aircraft positions', options);

        try {
            // Parse bbox if provided
            let lamin = 0, lomin = -73, lamax = 12, lomax = -60; // Venezuela default

            if (options.bbox) {
                const [west, south, east, north] = options.bbox.split(',').map(Number);
                lamin = south;
                lomin = west;
                lamax = north;
                lomax = east;
            }

            // Build request URL
            const url = `${this.baseUrl}/states/all?lamin=${lamin}&lomin=${lomin}&lamax=${lamax}&lomax=${lomax}`;

            // Add auth if available
            const authConfig = config.openskyUsername && config.openskyPassword
                ? { auth: { username: config.openskyUsername, password: config.openskyPassword } }
                : {};

            const response = await axios.get(url, {
                ...authConfig,
                timeout: 10000,
            });

            if (!response.data?.states) {
                return [];
            }

            // Map OpenSky response to our format
            const positions: AircraftPosition[] = response.data.states
                .slice(0, options.limit || 100)
                .map((state: any[]) => ({
                    id: `aircraft-${state[0]}`,
                    entityType: 'aircraft' as const,
                    icao24: state[0],
                    callsign: state[1]?.trim() || null,
                    originCountry: state[2],
                    position: {
                        latitude: state[6],
                        longitude: state[5],
                    },
                    altitude: state[7],
                    onGround: state[8],
                    velocity: state[9],
                    heading: state[10],
                    verticalRate: state[11],
                    squawk: state[14],
                    timestamp: new Date(state[3] * 1000).toISOString(),
                    source: {
                        name: 'OpenSky Network',
                        type: 'opensky',
                        retrievedAt: new Date().toISOString(),
                    },
                }));

            return positions;
        } catch (error) {
            logger.error('Failed to fetch aircraft positions:', error);
            // Return empty array on error - don't break the API
            return [];
        }
    }

    /**
     * Get aircraft details by ICAO24
     */
    async getAircraftDetails(icao24: string): Promise<AircraftPosition | null> {
        logger.debug('Fetching aircraft details', { icao24 });

        try {
            const url = `${this.baseUrl}/states/all?icao24=${icao24.toLowerCase()}`;

            const authConfig = config.openskyUsername && config.openskyPassword
                ? { auth: { username: config.openskyUsername, password: config.openskyPassword } }
                : {};

            const response = await axios.get(url, {
                ...authConfig,
                timeout: 10000,
            });

            if (!response.data?.states?.[0]) {
                return null;
            }

            const state = response.data.states[0];
            return {
                id: `aircraft-${state[0]}`,
                entityType: 'aircraft',
                icao24: state[0],
                callsign: state[1]?.trim() || null,
                originCountry: state[2],
                position: {
                    latitude: state[6],
                    longitude: state[5],
                },
                altitude: state[7],
                onGround: state[8],
                velocity: state[9],
                heading: state[10],
                verticalRate: state[11],
                squawk: state[14],
                timestamp: new Date(state[3] * 1000).toISOString(),
                source: {
                    name: 'OpenSky Network',
                    type: 'opensky',
                    retrievedAt: new Date().toISOString(),
                },
            };
        } catch (error) {
            logger.error('Failed to fetch aircraft details:', error);
            return null;
        }
    }
}
