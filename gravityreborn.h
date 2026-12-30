//
//  gravityreborn.h
//  Gravity Reborn native physics backend, adapted from Cyanide Gravity Lite.
//

#ifndef gravitylite_h
#define gravitylite_h

#import <stdbool.h>

typedef struct {
    bool includeDock;
    bool allowsRotation;
    double magnitude;
    double bounce;
    double friction;
    double resistance;
    double angularResistance;
    double explosionForce;
} GravityRebornConfig;

bool gravityreborn_apply_in_session(GravityRebornConfig config);
bool gravityreborn_stop_in_session(void);
bool gravityreborn_explosion_in_session(double force);
bool gravityreborn_update_gravity_angle_in_session(double angle, double magnitude);
void gravityreborn_forget_remote_state(void);

#endif /* gravitylite_h */
