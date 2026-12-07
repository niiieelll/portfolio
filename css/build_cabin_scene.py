import bpy
import math

# --- Clear the scene ---
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()


def make_material(name, color, roughness=0.6):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = color
    bsdf.inputs["Roughness"].default_value = roughness
    return mat


def assign(obj, mat):
    obj.data.materials.append(mat)


# --- Materials ---
grass = make_material("Grass", (0.10, 0.35, 0.08, 1))
wood = make_material("Wood", (0.45, 0.27, 0.12, 1))
roof_mat = make_material("Roof", (0.50, 0.08, 0.06, 1))
door_mat = make_material("Door", (0.20, 0.10, 0.05, 1))
trunk_mat = make_material("Trunk", (0.30, 0.18, 0.08, 1))
leaves = make_material("Leaves", (0.05, 0.28, 0.07, 1))

# --- Ground ---
bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, 0))
ground = bpy.context.active_object
ground.name = "Ground"
assign(ground, grass)

# --- Cabin walls ---
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 1))
walls = bpy.context.active_object
walls.name = "Cabin_Walls"
walls.scale = (3, 2.5, 1)
assign(walls, wood)

# --- Roof (4-sided cone rotated to look like a pyramid) ---
bpy.ops.mesh.primitive_cone_add(
    vertices=4, radius1=2.6, depth=1.6, location=(0, 0, 2.8)
)
roof = bpy.context.active_object
roof.name = "Cabin_Roof"
roof.rotation_euler[2] = math.radians(45)
roof.scale = (1.15, 1.0, 1.0)
assign(roof, roof_mat)

# --- Door ---
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -1.26, 0.8))
door = bpy.context.active_object
door.name = "Door"
door.scale = (0.5, 0.05, 0.8)
assign(door, door_mat)

# --- Tree ---
bpy.ops.mesh.primitive_cylinder_add(radius=0.2, depth=1.5, location=(4.5, 2, 0.75))
trunk = bpy.context.active_object
trunk.name = "Tree_Trunk"
assign(trunk, trunk_mat)

bpy.ops.mesh.primitive_cone_add(radius1=1.1, depth=2.5, location=(4.5, 2, 2.7))
foliage = bpy.context.active_object
foliage.name = "Tree_Foliage"
assign(foliage, leaves)

# --- Sun ---
bpy.ops.object.light_add(type='SUN', location=(6, -6, 10))
sun = bpy.context.active_object
sun.name = "Sun"
sun.data.energy = 4
sun.rotation_euler = (math.radians(50), 0, math.radians(35))

# --- Camera ---
bpy.ops.object.camera_add(location=(9, -10, 5))
cam = bpy.context.active_object
cam.name = "Camera"
cam.rotation_euler = (math.radians(68), 0, math.radians(42))
bpy.context.scene.camera = cam

# --- Smooth shading on the tree and cabin parts ---
for obj in (trunk, foliage, roof):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.shade_smooth()
    obj.select_set(False)

print("Cabin scene built.")
