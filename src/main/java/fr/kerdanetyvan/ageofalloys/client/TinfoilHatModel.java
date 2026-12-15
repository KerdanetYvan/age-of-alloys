package fr.kerdanetyvan.ageofalloys.client;

import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import java.util.function.Consumer;
import net.minecraft.client.Minecraft;
import net.minecraft.client.model.HumanoidModel;
import net.minecraft.client.model.geom.ModelLayerLocation;
import net.minecraft.client.model.geom.PartPose;
import net.minecraft.client.model.geom.builders.CubeDeformation;
import net.minecraft.client.model.geom.builders.CubeListBuilder;
import net.minecraft.client.model.geom.builders.LayerDefinition;
import net.minecraft.client.model.geom.builders.MeshDefinition;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.item.ItemStack;
import net.minecraftforge.client.extensions.common.IClientItemExtensions;
import org.jetbrains.annotations.NotNull;

/**
 * The worn model of the tinfoil hat: the head of a normal helmet, with the cone on top. Client only.
 * <p>
 * Minecraft reads the zone x 32-63, y 0-15 of an armor layer as its "hat" part, a shell around the head.
 * The cone is drawn in that zone, so the hat part is replaced by the three cubes of the cone, which read
 * their own patterns of the texture ({@code tinfoil_layer_1.png}).
 */
public final class TinfoilHatModel {
    public static final ModelLayerLocation LAYER =
            new ModelLayerLocation(new ResourceLocation(AgeOfAlloys.MOD_ID, "tinfoil_hat"), "main");

    /** The plan of the model: the body of the outer armor, whose hat part is the cone. */
    public static LayerDefinition createLayer() {
        MeshDefinition mesh = HumanoidModel.createMesh(new CubeDeformation(1.0F), 0.0F);
        mesh.getRoot().addOrReplaceChild("hat", CubeListBuilder.create()
                .texOffs(32, 0).addBox(-3.5F, -11, -3.5F, 7, 2, 7)
                .texOffs(32, 9).addBox(-2.5F, -13, -2.5F, 5, 2, 5)
                .texOffs(52, 9).addBox(-1, -15, -1, 2, 2, 2), PartPose.ZERO);
        return LayerDefinition.create(mesh, 64, 32);
    }

    /** Gives the model to the helmet; the item calls this from {@code initializeClient}. */
    public static void register(Consumer<IClientItemExtensions> consumer) {
        consumer.accept(new IClientItemExtensions() {
            private HumanoidModel<?> model;

            @Override
            public @NotNull HumanoidModel<?> getHumanoidArmorModel(LivingEntity entity, ItemStack stack,
                                                                  EquipmentSlot slot, HumanoidModel<?> original) {
                if (model == null) {
                    model = new HumanoidModel<>(Minecraft.getInstance().getEntityModels().bakeLayer(LAYER));
                }
                return model;
            }
        });
    }

    private TinfoilHatModel() {
    }
}
